const express = require('express');
const router = express.Router();
const { generateTravelPlan, generateChatResponse } = require('../services/geminiService');
const Trip = require('../models/Trip');

router.post('/generate', async (req, res) => {
    try {
        const { origin, destination, startDate, endDate, budget, travelType, interests } = req.body;
        
        if (!origin || !destination || !startDate || !endDate || !budget) {
            return res.status(400).json({ error: "Missing required fields: origin, destination, startDate, endDate, budget." });
        }

        const prompt = `
        You are an expert AI Travel Architect and Local Guide.
        Origin: ${origin}
        Destination: ${destination}
        Start Date: ${startDate}
        End Date: ${endDate}
        Budget: ₹${budget} INR
        Travel Type: ${travelType}
        Interests: ${interests.join(', ')}

        Generate the response strictly as a valid JSON object exactly matching this schema contextually based on the inputs provided:
        {
          "origin": "${origin}",
          "destination": "${destination}",
          "dates": { "start": "${startDate}", "end": "${endDate}" },
          "travelInfo": {
            "estimatedTravelTime": "e.g. 2 hours 30 mins flight",
            "modeSuggestions": ["Flight", "Train (Rajdhani)"],
            "notes": "Book 2 months in advance for cheap flights."
          },
          "durationAnalysis": {
            "userTripDays": "e.g. 3",
            "minimumRecommendedDays": "e.g. 5",
            "isSufficient": false,
            "message": "3 days is quite rushed for this destination."
          },
          "budgetAnalysis": {
            "userBudget": "₹${budget}",
            "isSufficient": true,
            "minimumRequired": "e.g. ₹15000",
            "recommendedBudget": "e.g. ₹25000",
            "message": "Your budget is great for a comfortable trip."
          },
          "weather": { "expected": "Sunny", "temp": "28°C", "tip": "Wear sunscreen" },
          "seasonAdvice": {
            "isRecommended": true,
            "reason": "Perfect weather for beach activities.",
            "betterTimeToVisit": "October to March"
          },
          "safetyAdvice": {
            "commonScams": ["Fake taxi meters", "Overpriced clubs"],
            "thingsToAvoid": ["Isolated places at night"],
            "safetyTips": ["Use recognized cab apps"],
            "localRules": ["No drinking on public beaches"]
          },
          "plans": [
             {
               "title": "Plan 1: Relaxed & Luxurious",
               "budget": { "travel": "4000", "stay": "8000", "food": "3000", "total": "15000" },
               "itinerary": [
                 { "day": 1, "activities": [ { "time": "Morning - 10:00 AM", "title": "Example", "desc": "Example desc" } ] }
               ],
               "tips": ["Tip 1", "Tip 2"]
             }
             // Generate 3 to 5 distinct plans
          ]
        }
        
        Important Rules:
        1. All budget calculations and values MUST be in Indian Rupees (INR / ₹) based on realistic Indian or global pricing relative to destination.
        2. Give 3 to 5 realistic plans with different paces or focus (e.g., Adventure, Relaxed, Cultural).
        3. Do not include markdown wrappers, return ONLY the raw JSON string.
        `;

        const plan = await generateTravelPlan(prompt);
        res.json({ success: true, data: plan });
    } catch (error) {
        console.error("Generate Route Exception:", error);
        res.status(500).json({ success: false, error: error.message || "Unable to generate travel plan. Please try again." });
    }
});

router.post('/chat', async (req, res) => {
    try {
        const { history, message } = req.body;
        if (!message) return res.status(400).json({ error: "Message is required" });

        const answer = await generateChatResponse(history || [], message);
        res.json({ success: true, reply: answer });
    } catch (error) {
        res.status(500).json({ success: false, error: "Chat service unavailable right now." });
    }
});

router.post('/trips', async (req, res) => {
    try {
        const { destination, days, type, itinerary_data, image } = req.body;
        if (!destination) return res.status(400).json({ error: "Destination required" });

        const newTrip = new Trip({ destination, days, type, itinerary_data, image, date_created: new Date().toLocaleDateString() });
        const saved = await newTrip.save();
        res.json({ success: true, trip: saved });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to save trip. Ensure MongoDB is running." });
    }
});

router.get('/trips', async (req, res) => {
    try {
        // Find all trips if connection is alive.
        if (Trip.db.readyState !== 1) {
             return res.json({ success: true, trips: [], warning: "No DB connection" });
        }
        const trips = await Trip.find().sort({ _id: -1 });
        res.json({ success: true, trips });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to fetch trips." });
    }
});

router.delete('/trips/:id', async (req, res) => {
    try {
        if (Trip.db.readyState !== 1) {
             return res.status(500).json({ success: false, error: "No DB connection." });
        }
        const deletedTrip = await Trip.findByIdAndDelete(req.params.id);
        if (!deletedTrip) {
             return res.status(404).json({ success: false, error: "Trip not found." });
        }
        res.json({ success: true, message: "Trip deleted successfully." });
    } catch (error) {
        res.status(500).json({ success: false, error: "Failed to delete trip. Ensure valid ID." });
    }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { generateTravelPlan, generateChatResponse } = require('../services/geminiService');
const Trip = require('../models/Trip');

router.post('/generate', async (req, res) => {
    try {
        const { destination, days, budget, travelType, interests } = req.body;
        
        if (!destination || !days || !budget) {
            return res.status(400).json({ error: "Missing required fields: destination, days, budget." });
        }

        const prompt = `
        You are an expert AI Travel Architect. Create a highly detailed travel planner.
        Destination: ${destination}
        Duration: ${days} days
        Budget: $${budget}
        Travel Type: ${travelType}
        Interests: ${interests.join(', ')}

        Generate the response strictly as a valid JSON object exactly matching this schema:
        {
          "summary": "Magical summary of the trip",
          "itinerary": [
             { "day": 1, "activities": [ { "time": "Morning - 10:00 AM", "title": "Example", "desc": "Example desc" } ] }
          ],
          "budget": { "travel": "400", "stay": "800", "food": "300", "total": "1500" },
          "recommendations": { 
             "hotels": [ { "name": "Hotel XYZ", "desc": "Great views", "rating": "4.8" } ], 
             "food": [ { "name": "Bistro", "desc": "Local dishes", "rating": "4.5" } ] 
          },
          "weather": { "expected": "Sunny", "temp": "28°C", "tip": "Wear sunscreen" },
          "packing_list": ["item1", "item2"]
        }
        Do not include markdown wrappers, return ONLY the raw JSON string.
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

module.exports = router;

require("dotenv").config();

const { GoogleGenAI } = require('@google/genai');
const apiKey = process.env.GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE';
const ai = new GoogleGenAI({ apiKey });

async function generateTravelPlan(prompt) {
    if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
        throw new Error("GEMINI_API_KEY is missing. Please configure it in the .env file.");
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                // Flash model supports JSON schema output
                responseMimeType: "application/json",
            }
        });

        if (!response || !response.text) {
            throw new Error("Empty response from the AI Engine");
        }

        return JSON.parse(response.text);
    } catch (error) {
        console.error("Gemini Travel AI Error:", error);
        throw new Error(error.message || "Failed to generate travel plan from AI.");
    }
}

async function generateChatResponse(history, currentMessage) {
    if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
        return "I'm sorry, but my AI connection is not configured yet. Please add the GEMINI_API_KEY.";
    }

    try {
        let contents = "You are Planora, a friendly, intelligent Travel Planner AI. Answer concisely and use structured facts rather than huge paragraphs.\n\nConversation History:\n";
        history.forEach(m => {
            contents += `${m.role.toUpperCase()}: ${m.content}\n`;
        });
        contents += `USER: ${currentMessage}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: contents,
        });

        return response.text || "I'm speechless right now!";
    } catch (error) {
        console.error("Gemini Chat Error:", error);
        throw new Error("Failed to generate chat response.");
    }
}

module.exports = { generateTravelPlan, generateChatResponse };

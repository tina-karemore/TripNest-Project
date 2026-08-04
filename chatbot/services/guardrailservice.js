const ai = require("../../utils/gemini");

async function guardrail(question) {

    const prompt = `
You are an AI Guardrail for TripNest.

Your job is to decide whether a user's question is within the scope of TripNest.

ALLOW only if the question is about:
- Travel
- Hotels
- Destinations
- Bookings
- Accommodation
- Trip planning
- TripNest platform
- Login
- Signup
- Listings
- Reviews
- Payments
- Greetings

BLOCK if the question is about:
- Programming
- Coding
- Medical advice
- Legal advice
- Financial advice
- Politics
- Religion
- Violence
- Adult content
- Hacking
- Anything unrelated to TripNest

Return ONLY one word:

ALLOW
or
BLOCK

Question:
${question}
`;

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt
    });

    return response.text.trim().toUpperCase();

}

module.exports = guardrail;
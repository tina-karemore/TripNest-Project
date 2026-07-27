const Listing = require("../../models/listing");
const ai = require("../../utils/gemini");

async function recommendTravel(userQuery , conversationHistory) {

    const listings = await Listing.find({});

    const listingsText = listings
        .map((listing) => {
            return `
Title: ${listing.title}
Country: ${listing.country}
Price: ₹${listing.price}
Description: ${listing.description}
`;
        })
        .join("\n");

   
    const prompt = `
You are TripNest AI.

Your job is to recommend the most suitable stays from the available listings.

Conversation History:

${conversationHistory}

Available Listings:

${listingsText}

User Query:

${userQuery}

Return ONLY valid JSON.

Format:

{
  "recommendations": [
    {
      "title": "Hotel Name",
      "reason": "Reason"
    }
  ]
}

Rules:
- Recommend only from the available listings.
- Return exactly 3 recommendations.
- Do not include markdown.
- Return only JSON.
`;

    const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt
});

const aiResponse = JSON.parse(response.text);

let reply = "🏨 Based on your requirements, I recommend:\n\n";

aiResponse.recommendations.forEach((hotel, index) => {

    reply += `${index + 1}. ${hotel.title}\n`;
    reply += `Reason: ${hotel.reason}\n\n`;

});

reply += "Hope you find the perfect stay! 😊";

return reply;
}

module.exports = recommendTravel;
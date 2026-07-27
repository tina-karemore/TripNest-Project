const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");
const ai = require("../utils/gemini");

router.get("/", (req, res) => {
    res.render("ai/index");
});

router.post("/", async (req, res) => {
    const { query } = req.body;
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
You are an AI Travel Recommendation Assistant.

Available Listings:

${listingsText}

User Query:
${query}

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

  try{
  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt,
});
const aiResponse = JSON.parse(response.text);
const titles = aiResponse.recommendations.map((item) => item.title);
const recommendedListings = await Listing.find({
    title: { $in: titles }
});
   res.render("ai/results", {
            recommendedListings,
            recommendations: aiResponse.recommendations
        });
  }catch(err){
    console.error(err);
    res.send("Gemini is currently busy.Please try again in few minutes");
  }

});

module.exports = router;
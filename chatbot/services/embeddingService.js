const ai = require("../../utils/gemini");

async function generateEmbedding(text) {
    try {

        const response = await ai.models.embedContent({
            model: "gemini-embedding-001",
            contents: text
        });

        return response.embeddings[0].values;

    } catch (err) {
        console.error("Embedding Error:", err);
        throw err;
    }
}

module.exports = generateEmbedding;
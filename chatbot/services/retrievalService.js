const generateEmbedding = require("./embeddingService");
const {
    getCollectionByName,
    queryDocuments
} = require("./chromaService");

async function retrieveRelevantChunks(question) {

  
    const embedding = await generateEmbedding(question);

    
    const collection = await getCollectionByName("tripNest-support");

    if (!collection) {
        throw new Error("Collection not found!");
    }


    const results = await queryDocuments(
        collection.id,
        embedding,
        3
    );

    return results;
}

module.exports = retrieveRelevantChunks;
const path = require("path");

const loadDocuments = require("./documentLoader");
const chunkDocuments = require("./chunkService");
const generateEmbedding = require("./embeddingService");
const { createCollection,getCollectionByName, addDocuments  } = require("./chromaService");

async function ingestDocuments() {
    try {

        // 1. Load all markdown files
        const docsPath = path.join(__dirname, "../docs/platform");
        const documents = loadDocuments(docsPath);

        console.log(`Loaded ${documents.length} documents`);

        // 2. Split documents into chunks
        const chunks = chunkDocuments(documents);

        console.log(` Created ${chunks.length} chunks`);

        // 3. Generate embeddings for each chunk
        for (const chunk of chunks) {
            chunk.embedding = await generateEmbedding(chunk.text);
        }

        console.log(" Embeddings generated");

        // 4. Create collection (or get its details)
        let collection = await getCollectionByName("tripNest-support");

        if (!collection) {
        collection = await createCollection("tripNest-support");
}

        // 5. Store everything in ChromaDB
        await addDocuments(collection.id, chunks);

        console.log(" Documents successfully ingested!");

    } catch (err) {
        console.error("Ingestion Error:", err);
    }
}

module.exports = ingestDocuments;
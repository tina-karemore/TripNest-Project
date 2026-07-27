const axios = require("axios");

const chroma = axios.create({
    baseURL: process.env.CHROMA_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

const TENANT = "default_tenant";
const DATABASE = "default_database";

async function createCollection(name) {

    try {

        const response = await chroma.post(
            `/api/v2/tenants/${TENANT}/databases/${DATABASE}/collections`,
            {
                name
            }
        );

        return response.data;

    } catch (err) {

        if (err.response) {
            console.log(err.response.data);
        } else {
            console.log(err.message);
        }

        throw err;
    }

}
async function addDocuments(collectionId, chunks) {

    try {   

        const response = await chroma.post(
            `/api/v2/tenants/${TENANT}/databases/${DATABASE}/collections/${collectionId}/add`,
            {
                ids: chunks.map(chunk => chunk.id),

                documents: chunks.map(chunk => chunk.text),

                embeddings: chunks.map(chunk => chunk.embedding),

                metadatas: chunks.map(chunk => ({
                    source: chunk.source
                }))
            }
        );

        return response.data;

    } catch (err) {

        if (err.response) {
            console.log(err.response.data);
        } else {
            console.log(err.message);
        }

        throw err;
    }
}
async function getCollectionByName(name) {

    try {

        const response = await chroma.get(
            `/api/v2/tenants/${TENANT}/databases/${DATABASE}/collections`
        );

        const collection = response.data.find(col => col.name === name);

        return collection || null;

    } catch (err) {

        if (err.response) {
            console.log(err.response.data);
        } else {
            console.log(err.message);
        }

        throw err;
    }
}
async function queryDocuments(collectionId, embedding, nResults = 3) {

    try {

        const response = await chroma.post(
            `/api/v2/tenants/${TENANT}/databases/${DATABASE}/collections/${collectionId}/query`,
            {
                query_embeddings: [embedding],
                n_results: nResults
            }
        );

        return response.data;

    } catch (err) {

        if (err.response) {
            console.log(err.response.data);
        } else {
            console.log(err.message);
        }

        throw err;
    }
}

module.exports = {
    createCollection,
    getCollectionByName,
    addDocuments,
    queryDocuments
};
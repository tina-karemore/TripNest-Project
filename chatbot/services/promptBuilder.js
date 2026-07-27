function buildPrompt(question, retrievalResults ,conversationHistory) {

    // Extract only the retrieved documents
    const documents = retrievalResults.documents[0];

    // Combine them into one context
    const context = documents.join("\n\n");

    return `
You are TripNest Assistant.

You help users understand how the TripNest platform works.

Use the conversation history to understand the user's context.

Use ONLY the information provided in the retrieved context to answer questions about TripNest.

If the answer is not present in the context, politely say:

"This information is not available in TripNest's current knowledge base. Do not make up information.."

------------------------
Previous Conversation:

${conversationHistory}


------------------------
Context:

${context}

------------------------
User Question:

${question}

Answer:
`;

}

module.exports = buildPrompt;
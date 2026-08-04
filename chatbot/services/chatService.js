const ai = require("../../utils/gemini");

const retrieveRelevantChunks = require("./retrievalService");
const buildPrompt = require("./promptBuilder");
const classifyIntent = require("./intentClassifier");
const recommendTravel = require("./travelservice");
const {
    addMessage,
    getRecentMessages
} = require("./memoryService");
const guardrail = require("./guardrailservice");

async function chat(userId , question) {
    
    await addMessage(userId, "user", question);
    const history = await getRecentMessages(userId);
    const conversationHistory = history
        .map(msg => `${msg.role}: ${msg.content}`)
        .join("\n");
   
const decision = await guardrail(question);

if (decision === "BLOCK") {

    const answer =
        "Sorry! I can only answer questions related to TripNest, travel recommendations, and the TripNest platform.";

    await addMessage(userId, "assistant", answer);

    return answer;
}
   //Intent classification
    const intent = await classifyIntent(question);

    if (intent === "TRAVEL") {

    const answer = await recommendTravel(question ,  conversationHistory);

    await addMessage(userId, "assistant", answer);

    return answer;
}

    if (intent === "PLATFORM") {

  
    const retrievalResults = await retrieveRelevantChunks(question);

    
    const prompt = buildPrompt(question, retrievalResults ,conversationHistory);

  
    const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt
    });

    const answer = response.text;

    await addMessage(userId, "assistant", answer);

    return answer;

    }
        if (intent === "GENERAL") {

    const quickReplies = {
        hello: "Hello! 👋 How can I help you with TripNest today?",
        hi: "Hello! 👋 How can I help you with TripNest today?",
        hey: "Hello! 👋 How can I help you with TripNest today?",
        hii: "Hello! 👋 How can I help you with TripNest today?",
        hiii: "Hello! 👋 How can I help you with TripNest today?",
        "good morning": "Good morning! ☀️ How can I help you with TripNest today?",
        "good evening": "Good evening! 🌙 How can I help you with TripNest today?",
        thanks: "You're welcome! 😊",
        "thank you": "You're welcome! 😊",
        bye: "Goodbye! 👋 Have a great day!",
        goodbye: "Goodbye! 👋 Have a great day!",
        ok: "Sure! 😊",
        okay: "Sure! 😊"
    };

    const input = question.toLowerCase().trim();

    if (quickReplies[input]) {

        const answer = quickReplies[input];

        await addMessage(userId, "assistant", answer);

        return answer;
    }


    const answer =
        "I'm TripNest AI and I can help you with travel recommendations and TripNest-related queries. Please ask me about destinations, accommodations, bookings, or any feature of the TripNest platform.";

    await addMessage(userId, "assistant", answer);

    return answer;
    }
}

module.exports = chat;
const Conversation = require("../../models/Conversation");

async function getConversation(userId) {
    let conversation = await Conversation.findOne({ user: userId });

    if (!conversation) {
        conversation = await Conversation.create({
            user: userId,
            messages: []
        });
    }

    return conversation;
}

async function addMessage(userId, role, content) {
    const conversation = await getConversation(userId);

    conversation.messages.push({
        role,
        content
    });

    if (conversation.messages.length > 10) {
        conversation.messages = conversation.messages.slice(-10);
    }

    await conversation.save();

    return conversation;
}


async function getRecentMessages(userId) {
    const conversation = await getConversation(userId);

    return conversation.messages;
}


async function clearConversation(userId) {
    await Conversation.findOneAndUpdate(
        { user: userId },
        {
            $set: {
                messages: []
            }
        }
    );
}

module.exports = {
    getConversation,
    addMessage,
    getRecentMessages,
    clearConversation
};
const chat = require("../chatbot/services/chatService");

async function sendMessage(req, res) {

    try {

        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required."
            });
        }
        
        const userId = req.user._id.toString();
        const reply = await chat(userId , message);

        res.json({
            success: true,
            reply
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Something went wrong."
        });

    }

}

module.exports = {
    sendMessage
};
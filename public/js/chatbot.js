const chatToggle = document.getElementById("chat-toggle");
const chatContainer = document.getElementById("chat-container");
const closeChat = document.getElementById("close-chat");

const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");

chatToggle.addEventListener("click", () => {
    chatContainer.classList.remove("hidden");
});

closeChat.addEventListener("click", () => {
    chatContainer.classList.add("hidden");
});

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(`${sender}-message`);

    messageDiv.innerHTML = message.replace(/\n/g, "<br>");

    chatBody.appendChild(messageDiv);

    chatBody.scrollTop = chatBody.scrollHeight;
}

async function sendMessage() {

    const message = chatInput.value.trim();

    if (!message) {
        return;
    }

    addMessage(message, "user");

    chatInput.value = "";
   
    const loadingMessage = document.createElement("div");

    loadingMessage.classList.add("bot-message", "loading");

    loadingMessage.innerHTML = `
      <strong>🤖 TripNest AI</strong>
      <div class="typing-indicator">
        <span></span>
        <span></span>
        <span></span>
    </div>
`;

    chatBody.appendChild(loadingMessage);
    chatBody.scrollTop = chatBody.scrollHeight;

    
    sendBtn.disabled = true;
    chatInput.disabled = true;

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message
            })
        });

        const data = await response.json();

        loadingMessage.remove();

        addMessage(data.reply, "bot");

    } catch (err) {

        console.error(err);

        loadingMessage.remove();

        addMessage(
            "⚠️ Sorry! TripNest AI is currently unavailable. Please try again.",
            "bot"
        );

    } finally {

        sendBtn.disabled = false;
        chatInput.disabled = false;
        chatInput.focus();

    }

}

sendBtn.addEventListener("click", sendMessage);

chatInput.addEventListener("keydown", (e) => {
        console.log(e.key);

       if (e.key === "Enter") {

        sendMessage();
    }

});
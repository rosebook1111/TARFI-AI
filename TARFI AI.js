
const input = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const messages = document.getElementById("messages");
const welcomeScreen = document.getElementById("welcomeScreen");
const newChat = document.getElementById("newChat");

async function sendMessage() {

    const text = input.value.trim();

    if (!text) return;

    welcomeScreen.style.display = "none";
    messages.style.display = "flex";

    // Display user message
    const userMessage = document.createElement("div");
    userMessage.className = "message user-message";

    const userLabel = document.createElement("div");
    userLabel.className = "message-label";
    userLabel.textContent = "YOU";

    const userText = document.createElement("div");
    userText.textContent = text;

    userMessage.append(userLabel, userText);
    messages.appendChild(userMessage);

    input.value = "";

    
        // Connect TARFI to the backend

        const assistantMessage = document.createElement("div");
        assistantMessage.className = "message assistant-message";

        const assistantLabel = document.createElement("div");
        assistantLabel.className = "message-label";
        assistantLabel.textContent = "✦ TARFI";

        const assistantText = document.createElement("div");
        assistantText.textContent = "Thinking...";

        assistantMessage.append(assistantLabel, assistantText);
        messages.appendChild(assistantMessage);

        try {
            const response = await fetch("http://127.0.0.1:8000/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: text
                })
            });

            if (!response.ok) {
                throw new Error("Backend connection failed");
            }

            const data = await response.json();
            assistantText.textContent = data.reply;

        } catch (error) {
            console.error("AI Error:", error);
            assistantText.textContent =
                "Sorry, I couldn't connect to TARFI AI. Please check the backend.";
        }


    messages.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });
}

sendButton.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }

});

document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", () => {
        input.value = button.dataset.prompt;
        sendMessage();
    });

});

newChat.addEventListener("click", () => {

    messages.innerHTML = "";
    messages.style.display = "none";
    welcomeScreen.style.display = "block";
    input.value = "";

});


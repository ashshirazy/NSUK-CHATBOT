let faqData = {};

// Load the FAQ data
async function loadFAQ() {
    try {
        const response = await fetch("faq.json");
        faqData = await response.json();
    } catch (error) {
        console.error("Error loading FAQs:", error);
    }
}

function sendMessage() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const query = input.value.trim().toLowerCase();

    if (query === "") return;

    // Display User Message
    addMessage(input.value, "user");
    input.value = "";

    // Show Typing Indicator
    const typingId = addMessage("Thinking...", "bot typing");

    setTimeout(() => {
        // Remove typing indicator and find answer
        const botMsgElements = document.getElementsByClassName("typing");
        if (botMsgElements.length > 0) botMsgElements[0].remove();

        let reply = "I'm sorry, I don't have information on that. Try asking about 'cut off mark' or 'post utme'.";

        // Logic to find match in JSON keys
        for (let key in faqData) {
            if (query.includes(key)) {
                reply = faqData[key];
                break;
            }
        }

        addMessage(reply, "bot");
    }, 1000);
}

function addMessage(text, className) {
    const chatBox = document.getElementById("chat-box");
    const msgDiv = document.createElement("div");
    msgDiv.className = className;
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    
    // Auto Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
    return msgDiv;
}

// Event Listeners
document.getElementById("send-btn").addEventListener("click", sendMessage);
document.getElementById("user-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

// Initialize
loadFAQ();
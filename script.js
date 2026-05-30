function sendMessage() {

    let input =
    document.getElementById("userInput").value;

    if (input.trim() === "") return;

    let chatbox =
    document.getElementById("chatbox");

    // USER MESSAGE
    chatbox.innerHTML += `
    <div class="user-message">
        ${input}
    </div>
    `;

    let response = processInput(input);

    // BOT RESPONSE
    setTimeout(() => {

        chatbox.innerHTML += `
        <div class="bot-message">
            ${response}
        </div>
        `;

        chatbox.scrollTop =
        chatbox.scrollHeight;

    }, 1000);

    document.getElementById("userInput").value = "";
}


// KNOWLEDGE-BASED RULE ENGINE
function processInput(input) {

    input = input.toLowerCase();

    // PANIC
    if (
        input.includes("panic") ||
        input.includes("hard to breathe") ||
        input.includes("can't breathe")
    ) {

        return `
I understand how you feel 🌿<br><br>

<b>[THOUGHT]</b>
Stress overload detected.<br><br>

<b>[ACTION]</b>
Thought listing exercise activated.<br><br>

Try writing down your thoughts
one by one to organize your mind.
`;
    }

    // ANXIETY
    else if (
        input.includes("anxious") ||
        input.includes("nervous")
    ) {

       return `
I understand how you feel 🌿<br><br>

<b>[THOUGHT]</b>
Anxiety symptoms detected.<br><br>

<b>[ACTION]</b>
Breathing exercise activated.<br><br>

1. Slowly breathe in through your nose<br>
2. Slowly breathe out through your mouth<br>
3. Repeat for a few minutes
`;
    }

    // OVERWHELMED
    else if (
        input.includes("overwhelmed") ||
        input.includes("stress")
    ) {

        return `
I understand how you feel 🌿<br><br>

<b>[THOUGHT]</b>
Stress overload detected.<br><br>

<b>[ACTION]</b>
Thought listing exercise activated.<br><br>

Try writing down your thoughts
one by one to organize your mind.
`;
    }

    // DEFAULT
    else {

        return `
        I understand how you feel 🌿<br><br>

        You may try:
        <br>• Breathing exercises
        <br>• Grounding techniques
        <br>• Talking to someone you trust
        `;
    }
}


// QUICK BUTTONS
function quickReply(message) {

    document.getElementById("userInput").value =
    message;

    sendMessage();
}
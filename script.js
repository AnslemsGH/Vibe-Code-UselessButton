function displayMessage() {
    const messages = ["You tried.", "Again?", "Bold choice.", "Persistent, aren't you?", "Nothing happens.", "Why do you keep clicking?", "Still here?", "I'm not programmed for this.", "The void awaits.", "Click all you want.", "Your life has led you here.", "This is peak entertainment for you, huh?", "Even your clicks are meaningless.", "Congratulations, you've accomplished nothing."];
    const randomIndex = Math.floor(Math.random() * messages.length);
    const message = messages[randomIndex];

    const messageElement = document.getElementById("message");
    
    messageElement.textContent = message;

    setTimeout(() => {
        messageElement.textContent = "";
    }, 15000);
}

document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("actionButton");
    button.addEventListener("click", displayMessage);
});
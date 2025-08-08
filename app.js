const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");


const API_KEY = "AIzaSyA0NTBeuNHA1gE9NMfzKWHBuvN-tKFLk-w";

async function sendMessage(event) {
  event.preventDefault();

  const message = userInput.value.trim();
  if (!message) return;

 
  const userMsg = document.createElement("div");
  userMsg.className = "user-msg";
  userMsg.innerHTML = `<strong>You:</strong> ${message}`;
  chatBox.appendChild(userMsg);

  userInput.value = "";

  
  const loading = document.createElement("div");
  loading.className = "ai-msg";
  loading.id = "loading";
  loading.textContent = "Thinking... 🤔"; 
  chatBox.appendChild(loading);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`, 
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: message }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    console.log("Full response from Gemini:", data); // 🐞 Debug log

    document.getElementById("loading").remove();

    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";

    const aiReply = document.createElement("div");
    aiReply.className = "ai-msg";


   let finalText = `<strong>AI:</strong> ${aiText}`;


   if (/bye|thank you|see you/i.test(message)) {
    finalText += ` 😊<br><em>Good day!</em>`;
}


aiReply.innerHTML = finalText;
chatBox.appendChild(aiReply);


chatBox.scrollTop = chatBox.scrollHeight;

  } catch (error) {
    document.getElementById("loading").remove();

    const errorMsg = document.createElement("div");
    errorMsg.className = "ai-msg";
    errorMsg.innerHTML = `<strong>Error:</strong> ${error.message}`;
    chatBox.appendChild(errorMsg);

    console.error("Error during fetch:", error); 
  }
}

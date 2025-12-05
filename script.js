const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// FORM SUBMIT HANDLER
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // 1. Tampilkan pesan user
  appendMessage("user", userMessage);

  // reset input
  input.value = "";

  // 2. Tambahkan pesan bot sementara
  const thinkingMsg = appendMessage("bot", "Thinking...");

  try {
    // 3. Kirim permintaan ke backend
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        conversation: [{ role: "user", text: userMessage }],
      }),
    });

    // Jika server gagal
    if (!response.ok) {
      thinkingMsg.textContent = "Failed to get response from server.";
      return;
    }

    const data = await response.json();

    // 4. Ganti pesan Thinking... dengan hasil AI
    if (data && data.result) {
      thinkingMsg.textContent = data.result;
    } else {
      thinkingMsg.textContent = "Sorry, no response received.";
    }
  } catch (error) {
    console.error("Error:", error);
    thinkingMsg.textContent = "Server error.";
  }
});

// Fungsi untuk menambah pesan ke chat
function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;

  return msg; // agar bisa di-update (untuk Thinking...)
}

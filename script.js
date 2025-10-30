document.getElementById("signupForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  const responseText = document.getElementById("response");
  responseText.textContent = "Submitting...";

  try {
    const res = await fetch("https://script.google.com/macros/s/AKfycbwmrdQJgy19L3_oF2DpiK-0BbNxl3NXDsuzo54Tnn7U6dla46-on_0Xove1VeLsQFJz/exec", {
      method: "POST",
      body: JSON.stringify({ name, email, phone }),
    });

    const text = await res.text();
    if (text.includes("Success")) {
      responseText.textContent = "✅ Slot claimed successfully!";
      document.getElementById("signupForm").reset();
    } else if (text.includes("Slots Full")) {
      responseText.textContent = "❌ Sorry, all slots have been filled.";
    } else {
      responseText.textContent = "⚠️ Something went wrong. Try again later.";
    }
  } catch (err) {
    responseText.textContent = "⚠️ Error submitting. Check your internet connection.";
  }
});
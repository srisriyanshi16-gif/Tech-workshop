// script.js
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !email || !phone) {
    message.textContent = "Please fill in all three fields.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "Please enter a valid email address.";
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    message.textContent = "Phone number must contain 10 digits.";
    return;
  }

  message.textContent = "Thank you, " + name + "! Your demo submission is valid.";
  form.reset();
});

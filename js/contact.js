const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#c-name");
const emailInput = document.querySelector("#c-email");
const phoneInput = document.querySelector("#c-phone");
const monthInput = document.querySelector("#c-month");
const travelersField = document.querySelector("#c-travelers");
const topicSelect = document.querySelector("#c-topic");
const messageInput = document.querySelector("#c-message");
const consentBox = document.querySelector("#c-consent");
const contactStatus = document.querySelector("#contact-status");

function validateName() {
  if (nameInput.value.trim().length < 2) {
    return showError(nameInput, "Please enter your name (at least 2 characters).");
  }
  return showError(nameInput, "");
}

function validateEmail() {
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(emailInput.value.trim())) {
    return showError(emailInput, "Please enter a valid email, e.g. name@example.com.");
  }
  return showError(emailInput, "");
}

function validatePhone() {
  const phone = phoneInput.value.trim();
  if (phone !== "" && !/^\+?[0-9\s-]{7,16}$/.test(phone)) {
    return showError(phoneInput, "Phone may only contain digits, spaces, + and -.");
  }
  return showError(phoneInput, "");
}

function validateMonth() {
  if (monthInput.value === "") {
    return showError(monthInput, "Please choose your travel month.");
  }
  if (monthInput.value < getToday().slice(0, 7)) {
    return showError(monthInput, "Travel month cannot be in the past.");
  }
  return showError(monthInput, "");
}

function validateTravelers() {
  const travelers = Number(travelersField.value);
  if (!Number.isInteger(travelers) || travelers < 1 || travelers > 12) {
    return showError(travelersField, "Travelers must be a whole number from 1 to 12.");
  }
  return showError(travelersField, "");
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  if (length > 500){
    return showError(messageInput,"Message is too long (max 500 characters).");
  }
  if (length < 20) {
    return showError(messageInput, "Message is too short (" + length + "/20 characters).");
  }
  return showError(messageInput, "");
}

function validateConsent() {
  if (!consentBox.checked) {
    return showError(consentBox, "Please confirm to send the form.");
  }
  return showError(consentBox, "");
}

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
monthInput.addEventListener("blur", validateMonth);
travelersField.addEventListener("blur", validateTravelers);
messageInput.addEventListener("blur", validateMessage);
consentBox.addEventListener("change", validateConsent);

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const results = [validateName(), validateEmail(), validatePhone(), validateMonth(), validateTravelers(), validateMessage(), validateConsent()];

  if (results.includes(false)) {
    contactStatus.textContent = "Please correct the errors above.";
    contactStatus.className = "form-status fail";
    return;
  }

  const inquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
  inquiries.push({
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    month: monthInput.value,
    travelers: Number(travelersField.value),
    topic: topicSelect.value,
    message: messageInput.value.trim()
  });
  localStorage.setItem("inquiries", JSON.stringify(inquiries));

  contactStatus.textContent = "Thank you, " + nameInput.value.trim() + "! We will answer within 2 working days.";
  contactStatus.className = "form-status ok";
  contactForm.reset();
});


const form = document.querySelector("#contactForm");

const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");

const firstNameFeedback = document.querySelector("#firstNameFeedback");
const emailFeedback = document.querySelector("#emailFeedback");
const messageFeedback = document.querySelector("#messageFeedback");
const consentFeedback = document.querySelector("#consentFeedback");

const confirmBox = document.querySelector("#confirmBox");


function showError(field, feedback, text) {
  field.classList.add("is-invalid");
  field.setAttribute("aria-invalid", "true");
  feedback.textContent = text;
}

function clearError(field, feedback) {
  field.classList.remove("is-invalid");
  field.removeAttribute("aria-invalid");
  feedback.textContent = "";
}

form.addEventListener("submit", (event) => {

  event.preventDefault();

  let firstInvalid = null;

  confirmBox.classList.add("d-none");

  if (firstName.value.trim() === "") {
    showError(firstName, firstNameFeedback, "Please enter your first name.");

    firstInvalid = firstName;
  } else {
    clearError(firstName, firstNameFeedback);
  }

  // Validate email
  if (email.value.trim() === "") {
    showError(email, emailFeedback, "Please enter your email address.");

    if (firstInvalid === null) {
      firstInvalid = email;
    }

  } else if (!email.validity.valid) {
    showError(email, emailFeedback, "Please enter a valid email address.");

    if (firstInvalid === null) {
      firstInvalid = email;
    }

  } else {
    clearError(email, emailFeedback);
  }

  if (message.value.trim().length < 10) {
    showError(message, messageFeedback, "Please enter a message of at least 10 characters.");

    if (firstInvalid === null) {
      firstInvalid = message;
    }

  } else {
    clearError(message, messageFeedback);
  }

  if (!consent.checked) {
    showError(consent, consentFeedback, "You must agree to be contacted.");

    if (firstInvalid === null) {
      firstInvalid = consent;
    }

  } else {
    clearError(consent, consentFeedback);
  }

  if (firstInvalid !== null) {
    firstInvalid.focus();
    return;
  }

  confirmBox.textContent =
    `Thanks, ${firstName.value.trim()}! Your message has been received.`;

  confirmBox.classList.remove("d-none");

  form.reset();

});

firstName.addEventListener("input", () => {
  if (firstName.value.trim() !== "") {
    clearError(firstName, firstNameFeedback);
  }
});


email.addEventListener("input", () => {
  if (email.value.trim() !== "" && email.validity.valid) {
    clearError(email, emailFeedback);
  }
});


message.addEventListener("input", () => {
  if (message.value.trim().length >= 10) {
    clearError(message, messageFeedback);
  }
});


consent.addEventListener("input", () => {
  if (consent.checked) {
    clearError(consent, consentFeedback);
  }
});

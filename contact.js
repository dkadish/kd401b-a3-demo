// Contact form (v0.3)
// Without this file the form still works: the browser checks the fields
// and Formspree shows its own "thanks" page. This file adds two things
// from the Figma design:
//   1. Error messages in my own words, under the field (not browser bubbles)
//   2. A success message on this page, in place of the form

const form = document.querySelector("#contact-form");
const start = document.querySelector("#contact-start");
const success = document.querySelector("#contact-success");

// Turn off the browser's own error bubbles, now that we show our own
form.noValidate = true;

// The error microcopy from Thursday's Figma exercise
const messages = {
  email: {
    valueMissing: "Enter your email address so I can reply to you",
    typeMismatch:
      "Check your email address. It should look like name@example.com",
  },
  message: {
    valueMissing: "Write a short message before sending",
  },
};

// Shows or hides the error under one field. Returns true if the field is OK.
function checkField(field) {
  const error = document.querySelector(`#${field.id}-error`);
  const fieldMessages = messages[field.id];
  let text = "";

  if (field.validity.valueMissing) {
    text = fieldMessages.valueMissing;
  } else if (field.validity.typeMismatch || field.validity.patternMismatch) {
    // typeMismatch: no @. patternMismatch: no dot after the @ (the pattern
    // attribute on the input), so "name@gmail" counts as a mistake too.
    text = fieldMessages.typeMismatch;
  }

  if (text === "") {
    field.removeAttribute("aria-invalid");
    error.hidden = true;
    return true;
  }

  field.setAttribute("aria-invalid", "true");
  error.querySelector(".error-text").textContent = text;
  error.hidden = false;
  return false;
}

const fields = [form.elements.email, form.elements.message];

// Once a field shows an error, check it again as the visitor fixes it
for (const field of fields) {
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") {
      checkField(field);
    }
  });
}

form.addEventListener("submit", async (event) => {
  // Stay on this page instead of going to Formspree's page
  event.preventDefault();

  // Check every field, then move the focus to the first one with an error
  let firstProblem = null;
  for (const field of fields) {
    if (!checkField(field) && firstProblem === null) {
      firstProblem = field;
    }
  }
  if (firstProblem !== null) {
    firstProblem.focus();
    return;
  }

  // Send the form to Formspree in the background
  const sendError = document.querySelector("#send-error");
  sendError.hidden = true;

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (!response.ok) {
      throw new Error("Formspree said no");
    }

    // Swap the form for the success message. What the visitor typed is
    // put in with textContent, never as HTML.
    document.querySelector("#success-email").textContent =
      form.elements.email.value;
    start.hidden = true;
    success.hidden = false;
    document.querySelector("#success-heading").focus();
  } catch {
    sendError.querySelector(".error-text").textContent =
      "Your message wasn't sent. Check your internet connection and try again.";
    sendError.hidden = false;
  }
});

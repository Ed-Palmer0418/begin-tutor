// Demo contact form: shows a preview of the message on the page.
// Nothing is sent or stored, because this site has no server.

const form = document.getElementById("contact-form");
const result = document.getElementById("form-result");
const preview = document.getElementById("message-preview");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the browser from sending the form

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // textContent shows typed text as plain text, never as HTML
  preview.textContent = "From: " + name + " (" + email + ")\n\n" + message;
  result.classList.remove("d-none");
  result.focus();
});

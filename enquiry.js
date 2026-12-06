(() => {
const form = document.getElementById("trial-form");
if (!form) return;
const contactField = document.getElementById("contact-value");
const contactLabel = document.getElementById("contact-label");
function updateContactMethod() {
  const method = form.querySelector('[name="contact-method"]:checked').value;
  const telegram = method === "telegram";
  contactLabel.textContent = telegram ? "Телефон или имя пользователя" : "Номер телефона";
  contactField.type = telegram ? "text" : "tel";
  contactField.inputMode = telegram ? "text" : "tel";
  contactField.autocomplete = telegram ? "off" : "tel";
  contactField.placeholder = telegram ? "@username или +7 (999) 000-00-00" : "+7 (999) 000-00-00";
  contactField.setCustomValidity("");
  document.getElementById("form-status").hidden = true;
}
form.querySelectorAll('[name="contact-method"]').forEach((input) => {
  input.addEventListener("change", updateContactMethod);
});
form.addEventListener("input", (event) => {
  event.target.setCustomValidity?.("");
  document.getElementById("form-status").hidden = true;
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("parent-name");
  if (!name.value.trim()) name.setCustomValidity("Введите ваше имя");
  const contact = contactField.value.trim();
  const method = form.querySelector('[name="contact-method"]:checked').value;
  const phoneDigits = contact.replace(/\D/g, "");
  const validPhone = /^\+?[\d\s().-]+$/.test(contact) && phoneDigits.length >= 10 && phoneDigits.length <= 15;
  const validHandle = method === "telegram" && /^@[a-zA-Z0-9_]{3,32}$/.test(contact);
  if (!validPhone && !validHandle) {
    contactField.setCustomValidity(method === "telegram" ? "Укажите телефон или @username" : "Укажите номер телефона");
  }
  if (!form.reportValidity()) return;
  // Submission will be connected later; no contact data is sent or stored.
  document.getElementById("form-status").hidden = false;
});
updateContactMethod();
form.querySelector('[type="submit"]').disabled = false;
})();

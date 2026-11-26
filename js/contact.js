const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Your entries passed the form check. No message was sent.";
});

form.addEventListener("input", () => {
    status.textContent = "";
});

form.querySelector("button[type='submit']").disabled = false;

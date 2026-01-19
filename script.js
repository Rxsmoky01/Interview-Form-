const form = document.querySelector("form");
const toast = document.querySelector(".toast");
const toastMsg = toast.querySelector("p");
const icon = toast.querySelector(".icon");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
        showToast("Please fill the form", "error", "✖");
        return;
    }

    showToast("Form submitted successfully", "success", "✔");
    form.reset();
});

function showToast(message, type, iconText) {
    toast.classList.remove("success", "error", "active");

    toastMsg.textContent = message;
    icon.textContent = iconText;
    toast.classList.add(type);

    void toast.offsetWidth; // restart animation
    toast.classList.add("active");
}

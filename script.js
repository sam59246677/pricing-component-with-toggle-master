const checkbox = document.querySelector("input");
const basic = document.querySelector(".basic");
const professional = document.querySelector(".professional");
const master = document.querySelector(".master");

checkbox.addEventListener("change", () => {
    basic.textContent = "199.99";
    professional.textContent = "249.99";
    master.textContent = "399.99";

    if (checkbox.checked) {
        basic.textContent = "19.99";
        professional.textContent = "24.99";
        master.textContent = "39.99";
    }
});
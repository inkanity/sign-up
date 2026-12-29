const customCheckbox = document.querySelector(".page__form-custom-checkbox");
const label = document.querySelector(".label-checkbox");

customCheckbox.addEventListener("pointerdown", event => {
  event.target.classList.toggle("page__form-custom-checkbox_checked");
});

label.addEventListener("pointerdown", () => {
  customCheckbox.classList.toggle("page__form-custom-checkbox_checked");
});
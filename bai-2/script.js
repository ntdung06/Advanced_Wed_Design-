const cartCount = document.querySelector("#cart-count");
let count = 0;

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = String(count);
    cartCount.hidden = false;
  });
});

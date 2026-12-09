const cartCount = document.querySelector("#cart-count");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#product-search");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.querySelector("#no-results");

let count = 0;

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = String(count);
    cartCount.hidden = false;
  });
});

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("vi");
  let visibleProducts = 0;

  productCards.forEach((card) => {
    const matches = card.dataset.search.toLocaleLowerCase("vi").includes(searchTerm);
    card.hidden = !matches;
    if (matches) visibleProducts += 1;
  });

  noResults.hidden = visibleProducts > 0;
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

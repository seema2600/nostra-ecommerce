// --------- Product Search + Filter Logic ---------
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const products = document.querySelectorAll(".product-card");

  let currentFilter = "all";

  function applyFilters() {
    const searchText = searchInput
      ? searchInput.value.toLowerCase().trim()
      : "";

    products.forEach((product) => {
      const name = product.dataset.name; // from data-name
      const category = product.dataset.category; // from data-category

      const matchesSearch = name.includes(searchText);
      const matchesFilter =
        currentFilter === "all" || category === currentFilter;

      if (matchesSearch && matchesFilter) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  }

  // Search input listener (only on Collections page)
  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  // Filter buttons listener
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  // --------- Mobile Menu Toggle (for all pages) ---------
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }
});
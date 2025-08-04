const products = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 1200,
    inStock: true,
    description: "High-performance laptop",
    image: "images/laptop.jpg",
  },
  {
    id: 2,
    name: "T-Shirt",
    category: "Clothing",
    price: 20,
    inStock: true,
    description: "Comfortable cotton T-shirt",
    image: "images/tshirt.jpg",
  },
  {
    id: 3,
    name: "Coffee Mug",
    category: "Home",
    price: 10,
    inStock: false,
    description: "Ceramic coffee mug",
    image: "images/coffee-mug.jpg",
  },
  {
    id: 4,
    name: "Smartphone",
    category: "Electronics",
    price: 800,
    inStock: true,
    description: "Latest smartphone model",
    image: "images/smartphone.jpg",
  },
  {
    id: 5,
    name: "Jeans",
    category: "Clothing",
    price: 50,
    inStock: true,
    description: "Slim-fit denim jeans",
    image: "images/jeans.jpg",
  },
  {
    id: 6,
    name: "Book",
    category: "Books",
    price: 15,
    inStock: true,
    description: "Bestselling novel",
    image: "images/book.jpg",
  },
];

const productList = document.getElementById("product-list");
const categoryOptions = document.querySelectorAll(".category-option input[type='checkbox']");
const maxPriceInput = document.getElementById("max-price-input");
const minPriceDisplay = document.getElementById("min-price-display");
const maxPriceDisplay = document.getElementById("max-price-display");
const inStock = document.getElementById("in-stock");
const clearFilters = document.getElementById("clear-filters");
const sortBy = document.getElementById("sort-by");

// Set initial price display
minPriceDisplay.textContent = "$0";
maxPriceDisplay.textContent = `$${maxPriceInput.value}`;

// Update price display when input changes
maxPriceInput.addEventListener("input", () => {
  const maxPrice = Math.min(parseFloat(maxPriceInput.value) || 0, 2000); // Ensure max price doesn't exceed 2000
  maxPriceDisplay.textContent = `$${maxPrice}`;
  filterProducts();
});

// Sort products
function sortProducts(products) {
  const sortOption = sortBy.value;

  if (sortOption === "price-low-to-high") {
    return products.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-high-to-low") {
    return products.sort((a, b) => b.price - a.price);
  } else {
    return products; // Default sorting
  }
}

// Render products
function renderProducts(filteredProducts) {
  productList.innerHTML = filteredProducts
    .map(
      (product) => `
      <div class="product-card" data-category="${product.category}" data-price="${product.price}" data-stock="${product.inStock}">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">$${product.price}</p>
        <p>${product.category}</p>
        <p>${product.description}</p>
        <p class="${product.inStock ? "stock" : "out-of-stock"}">
          ${product.inStock ? "In Stock" : "Out of Stock"}
        </p>
        ${product.inStock ? '<button class="buy-now">Buy Now</button>' : ''}
      </div>
    `
    )
    .join("");
}

// Filter products
function filterProducts() {
  const selectedCategories = Array.from(categoryOptions)
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.value);
  const min = 0; // Min price is fixed at 0
  const max = parseFloat(maxPriceInput.value) || 2000; // Max price from input
  const onlyInStock = inStock.checked;

  let filtered = products.filter((product) => {
    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesPrice = product.price >= min && product.price <= max;
    const matchesStock = !onlyInStock || product.inStock;
    return matchesCategory && matchesPrice && matchesStock;
  });

  // Sort the filtered products
  filtered = sortProducts(filtered);

  renderProducts(filtered);
}

// Event listeners
categoryOptions.forEach((checkbox) => {
  checkbox.addEventListener("change", filterProducts);
});

inStock.addEventListener("change", filterProducts);
sortBy.addEventListener("change", filterProducts);

// Clear filters
clearFilters.addEventListener("click", () => {
  categoryOptions.forEach((checkbox) => (checkbox.checked = false));
  maxPriceInput.value = 2000;
  minPriceDisplay.textContent = "$0";
  maxPriceDisplay.textContent = "$2000";
  inStock.checked = false;
  sortBy.value = "default";
  filterProducts();
});

// Initial render
filterProducts();
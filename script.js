
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 1999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 3,
    name: "Running Shoes",
    category: "Fashion",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 5,
    name: "Fresh Apples",
    category: "Grocery",
    price: 180,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
  },
  {
    id: 6,
    name: "Coffee Beans",
    category: "Grocery",
    price: 350,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500"
  },
  {
    id: 7,
    name: "Modern Lamp",
    category: "Home",
    price: 899,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
  },
  {
    id: 8,
    name: "Sofa Cushion",
    category: "Home",
    price: 499,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500"
  }
];

let cart = [];

function displayProducts(list) {
  const container = document.getElementById("products");

  if (list.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  container.innerHTML = list.map(product => `
    <div class="product">
      <img src="${product.image}" alt="${product.name}"
           onerror="this.src='https://placehold.co/300x200?text=Product'">
      <h3>${product.name}</h3>
      <p>${product.category}</p>
      <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
      <button class="add-btn" onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

function filterProducts(category) {
  const filtered = category === "All"
    ? products
    : products.filter(p => p.category === category);

  displayProducts(filtered);
}

document.getElementById("search").addEventListener("input", function () {
  const searchText = this.value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchText) ||
    p.category.toLowerCase().includes(searchText)
  );

  displayProducts(filtered);
});

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cart-count").textContent = count;

  cartItems.innerHTML = cart.length === 0
    ? "<p>Your cart is empty.</p>"
    : cart.map(item => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>₹${item.price.toLocaleString("en-IN")} × ${item.quantity}</p>
        </div>
        <div>
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          ${item.quantity}
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
          <button onclick="removeItem(${item.id})">🗑</button>
        </div>
      </div>
    `).join("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("total").textContent =
    "Total: ₹" + total.toLocaleString("en-IN");
}

function changeQuantity(id, change) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeItem(id);
  } else {
    updateCart();
  }
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

function toggleCart() {
  const panel = document.getElementById("cart-panel");
  panel.style.display =
    panel.style.display === "block" ? "none" : "block";
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert("Demo checkout! Payment gateway is not connected yet.");
}

displayProducts(products);
updateCart();

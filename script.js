const products = [
  {
    id: 1,
    name: "Ноутбук Pro 14",
    price: 420000,
    emoji: "💻",
    description: "Мощный ноутбук для работы и учебы"
  },
  {
    id: 2,
    name: "Смартфон X",
    price: 280000,
    emoji: "📱",
    description: "Современный смартфон с хорошей камерой"
  },
  {
    id: 3,
    name: "Наушники AirSound",
    price: 45000,
    emoji: "🎧",
    description: "Беспроводные наушники с чистым звуком"
  },
  {
    id: 4,
    name: "Смарт-часы FitTime",
    price: 65000,
    emoji: "⌚",
    description: "Умные часы для спорта и уведомлений"
  },
  {
    id: 5,
    name: "Клавиатура Mech",
    price: 32000,
    emoji: "⌨️",
    description: "Механическая клавиатура с подсветкой"
  },
  {
    id: 6,
    name: "Мышь Ultra",
    price: 18000,
    emoji: "🖱️",
    description: "Удобная мышь для работы и игр"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsContainer = document.getElementById("products");
const cartItemsContainer = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutForm = document.getElementById("checkoutForm");
const orderDataField = document.getElementById("orderData");
const orderTotalField = document.getElementById("orderTotalField");
const orderCountField = document.getElementById("orderCountField");

function formatPrice(price) {
  return new Intl.NumberFormat("ru-RU").format(price) + " ₸";
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts() {
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">${product.emoji}</div>
      <h3 class="product-title">${product.name}</h3>
      <p class="product-desc">${product.description}</p>
      <div class="product-price">${formatPrice(product.price)}</div>
      <button class="btn btn-primary">Добавить в корзину</button>
    `;

    const button = card.querySelector("button");
    button.addEventListener("click", () => addToCart(product.id));

    productsContainer.appendChild(card);
  });
}

function addToCart(productId) {
  const found = cart.find((item) => item.id === productId);

  if (found) {
    found.quantity += 1;
  } else {
    const product = products.find((p) => p.id === productId);
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  renderCart();
}

function decreaseQuantity(productId) {
  const found = cart.find((item) => item.id === productId);
  if (!found) return;

  found.quantity -= 1;

  if (found.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  saveCart();
  renderCart();
}

function increaseQuantity(productId) {
  const found = cart.find((item) => item.id === productId);
  if (!found) return;

  found.quantity += 1;
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function buildOrderText() {
  if (cart.length === 0) return "Корзина пустая";

  const lines = cart.map((item, index) => {
    const itemTotal = item.price * item.quantity;
    return `${index + 1}. ${item.name} — ${item.quantity} шт. × ${formatPrice(item.price)} = ${formatPrice(itemTotal)}`;
  });

  lines.push("");
  lines.push(`Всего товаров: ${getCartCount()}`);
  lines.push(`Итого: ${formatPrice(getCartTotal())}`);

  return lines.join("\n");
}

function renderCart() {
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-text">Корзина пока пустая</p>`;
  } else {
    cartItemsContainer.innerHTML = "";

    cart.forEach((item) => {
      const itemEl = document.createElement("div");
      itemEl.className = "cart-item";

      itemEl.innerHTML = `
        <div class="cart-item-top">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price * item.quantity)}</div>
        </div>

        <div class="cart-item-controls">
          <div class="quantity-controls">
            <button class="qty-btn minus-btn" type="button">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn plus-btn" type="button">+</button>
          </div>

          <button class="remove-btn" type="button">Удалить</button>
        </div>
      `;

      itemEl.querySelector(".minus-btn").addEventListener("click", () => decreaseQuantity(item.id));
      itemEl.querySelector(".plus-btn").addEventListener("click", () => increaseQuantity(item.id));
      itemEl.querySelector(".remove-btn").addEventListener("click", () => removeFromCart(item.id));

      cartItemsContainer.appendChild(itemEl);
    });
  }

  const total = getCartTotal();
  const count = getCartCount();

  cartCountEl.textContent = count;
  cartTotalEl.textContent = formatPrice(total);

  orderDataField.value = buildOrderText();
  orderTotalField.value = formatPrice(total);
  orderCountField.value = String(count);
}

clearCartBtn.addEventListener("click", clearCart);

checkoutForm.addEventListener("submit", (e) => {
  if (cart.length === 0) {
    e.preventDefault();
    alert("Корзина пустая. Добавьте товары перед отправкой заказа.");
    return;
  }

  orderDataField.value = buildOrderText();
  orderTotalField.value = formatPrice(getCartTotal());
  orderCountField.value = String(getCartCount());

  // после успешной отправки FormSubmit уведет на _next
  // очистку корзины делаем с задержкой, чтобы данные успели отправиться
  setTimeout(() => {
    clearCart();
  }, 500);
});

renderProducts();
renderCart();
``
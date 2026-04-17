// =====================
// DADOS DOS PRODUTOS
// =====================
const products = [
  { id: 1,  name: "Impala 1967 Miniatura",         series: "supernatural",    badge: "badge-spn", label: "Supernatural",      image: "https://cdn.dlojavirtual.com/static1/105429/sku/mais-miniaturas-miniaturas-de-carros-1967-chevrolet-impala-ss-sport-sedan-w-dean-winchester-jada-toys-32250-1-24--p-1725555169416.jpg", price: 189.90 },
  { id: 3,  name: "Boneco Dean Winchester",        series: "supernatural",    badge: "badge-spn", label: "Supernatural",      image: "https://http2.mlstatic.com/D_NQ_NP_661025-MLB71278034461_082023-O.webp", price: 149.90 },
  { id: 4,  name: "Colar Antidemônio Réplica",     series: "supernatural",    badge: "badge-spn", label: "Supernatural",      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQHZsthLSdFpQ1qLMnDLIC98rWYefN6CMrzpyWB8WqnvJJwhf_1tsnxrHHRmjUOtBRXzqtxCN6OGaAcH02BxOtjFG1dBli2ww", price: 59.90  },
  { id: 5,  name: "Machado de Rick Grimes",        series: "the-walking-dead",badge: "badge-twd", label: "The Walking Dead",  image: "https://95186b00a1b893216479-3edab95dac25dea8d2c188c603fe84fe.ssl.cf1.rackcdn.com/05-TWD_NEW.jpg", price: 219.90 },
  { id: 6,  name: "Boneco Daryl Dixon",            series: "the-walking-dead",badge: "badge-twd", label: "The Walking Dead",  image: "https://http2.mlstatic.com/D_NQ_NP_2X_760362-CBT81409000331_122024-F.webp", price: 139.90 },
  { id: 7,  name: "Poster Série TWD",              series: "the-walking-dead",badge: "badge-twd", label: "The Walking Dead",  image: "https://m.media-amazon.com/images/I/6100o+piQjL._AC_SX679_.jpg", price: 49.90  },
  { id: 8,  name: "Caneca Walker Style",           series: "the-walking-dead",badge: "badge-twd", label: "The Walking Dead",  image: "https://http2.mlstatic.com/D_NQ_NP_2X_645919-MLA97354655773_112025-F.webp", price: 39.90  },
  { id: 9,  name: "Réplica Espada Valyria",        series: "game-of-thrones", badge: "badge-got", label: "Game of Thrones",   image: "https://tse3.mm.bing.net/th/id/OIP.d0t3aZGRSPKuj3rrWuJ0xAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", price: 349.90 },
  { id: 10, name: "Ovo de Dragão Colecionável",    series: "game-of-thrones", badge: "badge-got", label: "Game of Thrones",   image: "https://http2.mlstatic.com/D_NQ_NP_2X_880197-MLA103440253497_012026-F-ovo-de-drago-house-of-the-dragon-got-20cm-realista-com-base.webp", price: 129.90 },
  { id: 11, name: "Pin House Stark",               series: "game-of-thrones", badge: "badge-got", label: "Game of Thrones",   image: "https://th.bing.com/th?id=OPHS.zIygv8q%2flinX%2bQ474C474&w=248&h=248&c=17&o=5&pid=21.1", price: 34.90  },
  { id: 12, name: "Mapa de Westeros",              series: "game-of-thrones", badge: "badge-got", label: "Game of Thrones",   image: "https://th.bing.com/th/id/OPHS.jZ8WRJkt0qk2oA474C474?w=248&h=248&c=17&o=5&pid=21.1", price: 89.90  },
  { id: 13, name: "Capa da Central Perk",          series: "friends",         badge: "badge-fr",  label: "Friends",           image: "https://th.bing.com/th?id=OPHS.PXHT6df%2fcwjgNw474C474&w=200&h=207&c=17&pid=21.1", price: 44.90  },
  { id: 14, name: "Quadro 'How You Doin'",         series: "friends",         badge: "badge-fr",  label: "Friends",           image: "https://tse2.mm.bing.net/th/id/OIP.Ad_gPcDHwEE8pQTXGRppdAHaHx?rs=1&pid=ImgDetMain&o=7&rm=3", price: 54.90  },
  { id: 15, name: "Boneco Chandler Bing",          series: "friends",         badge: "badge-fr",  label: "Friends",           image: "https://th.bing.com/th?id=OPHS.8Hib4UEhKK%2fi4g474C474&w=160&h=150&c=17&pid=21.1", price: 134.90 },
  { id: 16, name: "Porta-chaves Central Perk",     series: "friends",         badge: "badge-fr",  label: "Friends",           image: "https://th.bing.com/th?id=OPHS.LH0a8ar8D8%2b3aQ474C474&w=248&h=248&c=17&o=5&pid=21.1", price: 24.90  },
];

// =====================
// ESTADO DA APLICAÇÃO
// =====================
let cart = {};
let currentFilter = "todos";

// =====================
// RENDERIZAÇÃO DE PRODUTOS
// =====================
function renderProducts() {
  const grid = document.getElementById("products-grid");

  const filtered =
    currentFilter === "todos"
      ? products
      : products.filter((p) => p.series === currentFilter);

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:#888; grid-column: 1/-1; text-align:center; padding: 32px 0;">Nenhum produto encontrado.</p>';
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <div class="product-card">
        <div class="product-img">
          <span class="series-badge ${p.badge}">${p.label}</span>
          <img src="${p.image}" alt="${p.name}">
        </div>
        <div class="product-info">
          <div class="product-name">${p.name}</div>
          <div class="product-series">${p.label}</div>
          <div class="product-price">R$ ${formatPrice(p.price)}</div>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Adicionar ao carrinho</button>
        </div>
      </div>
    `
    )
    .join("");
}

// =====================
// FILTRO POR SÉRIE
// =====================
function filter(category, btn) {
  currentFilter = category;

  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));

  btn.classList.add("active");
  renderProducts();
}

// =====================
// CARRINHO
// =====================
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart[id] = (cart[id] || 0) + 1;
  updateCartUI();
  showToast(product.image + " " + product.name + " adicionado!");
}

function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) {
    delete cart[id];
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = Object.values(cart).reduce((acc, qty) => acc + qty, 0);
  document.getElementById("cart-count").textContent = totalItems;

  const itemsEl = document.getElementById("cart-items");
  const footerEl = document.getElementById("cart-footer");
  const totalValueEl = document.getElementById("cart-total-value");

  const itemIds = Object.keys(cart).filter((id) => cart[id] > 0);

  if (itemIds.length === 0) {
    itemsEl.innerHTML = '<div class="empty-cart">Seu carrinho está vazio.</div>';
    footerEl.style.display = "none";
    return;
  }

  let total = 0;

  itemsEl.innerHTML = itemIds
    .map((id) => {
      const product = products.find((p) => p.id == id);
      const subtotal = product.price * cart[id];
      total += subtotal;

      return `
        <div class="cart-item">
          <div class="cart-item-icon">${product.icon}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${product.name}</div>
            <div class="cart-item-price">R$ ${formatPrice(product.price)} cada</div>
          </div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${id}, -1)">&#8722;</button>
            <span class="qty-num">${cart[id]}</span>
            <button class="qty-btn" onclick="changeQty(${id}, 1)">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  footerEl.style.display = "flex";
  totalValueEl.textContent = "R$ " + formatPrice(total);
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("open");
}

function checkout() {
  showToast("🎉 Pedido realizado com sucesso!");
  cart = {};
  updateCartUI();
  toggleCart();
}

// =====================
// NAVEGAÇÃO DE SEÇÕES
// =====================
function setSection(section, btn) {
  document.getElementById("section-loja").style.display =
    section === "loja" ? "" : "none";
  document.getElementById("section-sobre").style.display =
    section === "sobre" ? "" : "none";

  document
    .querySelectorAll(".nav-btn")
    .forEach((b) => b.classList.remove("active"));

  btn.classList.add("active");
}

// =====================
// TOAST DE NOTIFICAÇÃO
// =====================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

// =====================
// UTILITÁRIOS
// =====================
function formatPrice(value) {
  return value.toFixed(2).replace(".", ",");
}

// =====================
// INICIALIZAÇÃO
// =====================
renderProducts();
updateCartUI();

const WHATSAPP_NUMBER = "5577999036794";

// Catalogo base com variacoes disponiveis para cada produto.
const products = [
  {
    id: 1,
    name: "VOID Core Tee",
    category: "camisetas",
    price: 149.9,
    image: "./images/ex-produto.png",
    description: "Camiseta oversized em algodao pesado com assinatura VOID e presenca limpa.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Branco", "Azul"]
  },
  {
    id: 2,
    name: "Shadow Box Tee",
    category: "camisetas",
    price: 169.9,
    image: "./images/ex-produto.png",
    description: "Modelagem ampla, gola reforcada e visual brutalista para compor camadas urbanas.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Cinza", "Branco"]
  },
  {
    id: 3,
    name: "Noise Hoodie",
    category: "hoodies",
    price: 329.9,
    image: "./images/ex-produto.png",
    description: "Moletom premium com capuz estruturado e acabamento encorpado.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Off White", "Azul"]
  },
  {
    id: 4,
    name: "After Dark Hoodie",
    category: "hoodies",
    price: 349.9,
    image: "./images/ex-produto.png",
    description: "Bolso canguru, caimento relaxado e impacto visual direto.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Vermelho", "Cinza"]
  },
  {
    id: 5,
    name: "Cargo Signal Pants",
    category: "calcas",
    price: 289.9,
    image: "./images/ex-produto.png",
    description: "Calca cargo com bolsos amplos e proposta funcional para o cotidiano urbano.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Caqui", "Verde"]
  },
  {
    id: 6,
    name: "Voidline Pants",
    category: "calcas",
    price: 269.9,
    image: "./images/ex-produto.png",
    description: "Silhueta clean com tecido resistente e acabamento pensado para versatilidade street.",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Azul", "Cinza"]
  }
];

const productGrid = document.querySelector("#product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartCountElements = document.querySelectorAll("[data-cart-count]");
const cartTotalElements = document.querySelectorAll("[data-cart-total]");
const cartSummary = document.querySelector("[data-cart-summary]");
const cartList = document.querySelector("[data-cart-list]");
const miniCartItems = document.querySelector("[data-mini-cart-items]");
const checkoutButtons = document.querySelectorAll("[data-checkout]");
const scrollCartButton = document.querySelector("[data-scroll-cart]");
const cartPanel = document.querySelector("[data-cart-panel]");
const overlay = document.querySelector("[data-overlay]");
const cartButton = document.querySelector(".cart-button");
const closeCartButton = document.querySelector("[data-close-cart]");
const modal = document.querySelector("[data-product-modal]");
const closeModalButton = document.querySelector("[data-close-modal]");
const modalName = document.querySelector("[data-modal-name]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalPrice = document.querySelector("[data-modal-price]");
const modalDescription = document.querySelector("[data-modal-description]");
const modalImage = document.querySelector("[data-modal-image]");
const modalSize = document.querySelector("[data-modal-size]");
const modalColor = document.querySelector("[data-modal-color]");
const modalAddButton = document.querySelector("[data-modal-add]");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

let activeFilter = "todos";
let cart = [];
let selectedProductId = null;

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function getFilteredProducts() {
  if (activeFilter === "todos") {
    return products;
  }

  return products.filter((product) => product.category === activeFilter);
}

function buildOptions(options, placeholder) {
  const baseOption = `<option value="">${placeholder}</option>`;
  const renderedOptions = options
    .map((option) => `<option value="${option}">${option}</option>`)
    .join("");

  return `${baseOption}${renderedOptions}`;
}

// Renderiza o catalogo com seletores obrigatorios por card.
function renderProducts() {
  const filteredProducts = getFilteredProducts();

  productGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card" data-product-card="${product.id}">
          <div class="product-media">
            <img src="${product.image}" alt="${product.name}">
            <span class="product-tag">${product.category}</span>
          </div>
          <div class="product-body">
            <div class="product-header">
              <h3 class="product-name">${product.name}</h3>
              <strong class="product-price">${formatPrice(product.price)}</strong>
            </div>
            <p class="product-description">${product.description}</p>

            <div class="selector-grid">
              <label class="selector-group">
                <span>Tamanho</span>
                <select data-size-select>
                  ${buildOptions(product.sizes, "Escolha o tamanho")}
                </select>
              </label>
              <label class="selector-group">
                <span>Cor</span>
                <select data-color-select>
                  ${buildOptions(product.colors, "Escolha a cor")}
                </select>
              </label>
            </div>

            <div class="product-actions">
              <button class="btn outline-btn" type="button" data-details="${product.id}">
                Detalhes
              </button>
              <button class="btn btn-primary" type="button" data-add="${product.id}">
                Adicionar ao carrinho
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function updateCartCount() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  cartCountElements.forEach((element) => {
    element.textContent = itemCount;
  });
}

function updateCartSummary() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartSummary.textContent = `${totalItems} ${totalItems === 1 ? "item" : "itens"}`;
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCartItemsMarkup() {
  if (!cart.length) {
    return `
      <p class="cart-empty">
        Seu carrinho esta vazio. Escolha uma peca, selecione tamanho e cor, e monte seu proximo drop.
      </p>
    `;
  }

  return cart
    .map(
      (item) => `
        <article class="cart-item-section">
          <div class="cart-item-head">
            <div>
              <h3 class="cart-item-title">${item.name}</h3>
              <p class="cart-meta">Tamanho: ${item.size} | Cor: ${item.color}</p>
              <p class="cart-meta">Quantidade: ${item.quantity} x ${formatPrice(item.price)}</p>
            </div>
            <div>
              <strong class="cart-line-total">${formatPrice(item.price * item.quantity)}</strong>
              <button class="remove-item" type="button" data-remove="${item.key}">
                Remover
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

// Atualiza o mini cart lateral e a secao principal de carrinho.
function renderCart() {
  const total = getCartTotal();
  const cartMarkup = renderCartItemsMarkup();

  cartList.innerHTML = cartMarkup;
  miniCartItems.innerHTML = cartMarkup;
  cartTotalElements.forEach((element) => {
    element.textContent = formatPrice(total);
  });

  updateCartCount();
  updateCartSummary();
}

function clearInvalidState(selectElement) {
  if (selectElement) {
    selectElement.classList.remove("invalid");
  }
}

function validateSelection(size, color, selects) {
  const isValid = Boolean(size && color);

  if (selects.sizeSelect) {
    selects.sizeSelect.classList.toggle("invalid", !size);
  }

  if (selects.colorSelect) {
    selects.colorSelect.classList.toggle("invalid", !color);
  }

  if (!isValid) {
    alert("Escolha tamanho e cor antes de adicionar ao carrinho.");
  }

  return isValid;
}

function addToCart(productId, size, color) {
  const product = products.find((item) => item.id === productId);
  if (!product) {
    return;
  }

  const cartKey = `${productId}-${size}-${color}`;
  const existingItem = cart.find((item) => item.key === cartKey);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      key: cartKey,
      id: product.id,
      name: product.name,
      price: product.price,
      size,
      color,
      quantity: 1
    });
  }

  renderCart();
  openCart();
}

function removeFromCart(cartKey) {
  cart = cart
    .map((item) => {
      if (item.key === cartKey) {
        return { ...item, quantity: item.quantity - 1 };
      }

      return item;
    })
    .filter((item) => item.quantity > 0);

  renderCart();
}

function openCart() {
  cartPanel.classList.add("is-open");
  cartPanel.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartPanel.classList.remove("is-open");
  cartPanel.setAttribute("aria-hidden", "true");
  if (!modal.classList.contains("is-open")) {
    overlay.hidden = true;
  }
  document.body.classList.remove("cart-open");
}

// Preenche o modal com os dados e variacoes do produto selecionado.
function openModal(productId, selectedSize = "", selectedColor = "") {
  const product = products.find((item) => item.id === productId);
  if (!product) {
    return;
  }

  selectedProductId = productId;
  modalName.textContent = product.name;
  modalCategory.textContent = product.category;
  modalPrice.textContent = formatPrice(product.price);
  modalDescription.textContent = product.description;
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalSize.innerHTML = buildOptions(product.sizes, "Escolha o tamanho");
  modalColor.innerHTML = buildOptions(product.colors, "Escolha a cor");
  modalSize.value = selectedSize;
  modalColor.value = selectedColor;
  clearInvalidState(modalSize);
  clearInvalidState(modalColor);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  selectedProductId = null;
  if (!cartPanel.classList.contains("is-open")) {
    overlay.hidden = true;
  }
  document.body.classList.remove("modal-open");
}

function setActiveFilter(filter) {
  activeFilter = filter;

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });

  renderProducts();
}

function toggleMobileMenu() {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function getCardSelections(cardElement) {
  const sizeSelect = cardElement.querySelector("[data-size-select]");
  const colorSelect = cardElement.querySelector("[data-color-select]");

  return {
    size: sizeSelect.value,
    color: colorSelect.value,
    sizeSelect,
    colorSelect
  };
}

function checkoutOnWhatsApp() {
  if (!cart.length) {
    alert("Adicione produtos ao carrinho antes de finalizar a compra.");
    return;
  }

  const messageLines = [
    "Ola, VOID. Quero finalizar meu pedido:",
    ""
  ];

  cart.forEach((item, index) => {
    messageLines.push(
      `${index + 1}. ${item.name}`,
      `Tamanho: ${item.size}`,
      `Cor: ${item.color}`,
      `Quantidade: ${item.quantity}`,
      `Subtotal: ${formatPrice(item.price * item.quantity)}`,
      ""
    );
  });

  messageLines.push(`Total: ${formatPrice(getCartTotal())}`);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join("\n"))}`;
  window.open(whatsappUrl, "_blank");
}

// Delegacao dos botoes dos cards para validar variacoes antes da adicao.
productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const detailsButton = event.target.closest("[data-details]");

  if (addButton) {
    const cardElement = addButton.closest("[data-product-card]");
    const { size, color, sizeSelect, colorSelect } = getCardSelections(cardElement);

    if (!validateSelection(size, color, { sizeSelect, colorSelect })) {
      return;
    }

    addToCart(Number(addButton.dataset.add), size, color);
  }

  if (detailsButton) {
    const cardElement = detailsButton.closest("[data-product-card]");
    const { size, color } = getCardSelections(cardElement);
    openModal(Number(detailsButton.dataset.details), size, color);
  }
});

productGrid.addEventListener("change", (event) => {
  if (event.target.matches("[data-size-select], [data-color-select]")) {
    clearInvalidState(event.target);
  }
});

cartList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    removeFromCart(removeButton.dataset.remove);
  }
});

miniCartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    removeFromCart(removeButton.dataset.remove);
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => setActiveFilter(button.dataset.filter));
});

checkoutButtons.forEach((button) => {
  button.addEventListener("click", checkoutOnWhatsApp);
});

scrollCartButton.addEventListener("click", () => {
  closeCart();
  document.querySelector("#carrinho").scrollIntoView({ behavior: "smooth" });
});

cartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
closeModalButton.addEventListener("click", closeModal);

overlay.addEventListener("click", () => {
  closeCart();
  closeModal();
});

modalAddButton.addEventListener("click", () => {
  if (selectedProductId === null) {
    return;
  }

  const size = modalSize.value;
  const color = modalColor.value;

  if (!validateSelection(size, color, { sizeSelect: modalSize, colorSelect: modalColor })) {
    return;
  }

  addToCart(selectedProductId, size, color);
});

modalSize.addEventListener("change", () => clearInvalidState(modalSize));
modalColor.addEventListener("change", () => clearInvalidState(modalColor));

menuToggle.addEventListener("click", toggleMobileMenu);

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closeModal();
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

renderProducts();
renderCart();

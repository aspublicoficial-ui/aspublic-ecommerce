// Estado global do carrinho
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let products = [];

// Inicialização
document.addEventListener('DOMContentLoaded', async () => {
  updateCartBadge();
  await loadProducts();
  setupEventListeners();
});

// Carregar produtos da API
async function loadProducts() {
  try {
    const response = await fetch('/api/products');
    const data = await response.json();
    products = data.products || [];
    renderProducts(products);
  } catch (error) {
    console.error('Erro ao carregar produtos:', error);
  }
}

// Renderizar produtos
function renderProducts(productsToRender) {
  const container = document.getElementById('products-container');
  if (!container) return;

  container.innerHTML = productsToRender.map(product => `
    <div class="product-card" data-product-id="${product.id}">
      <div style="position: relative;">
        <img src="${product.image_url}" alt="${product.name}" class="product-image">
        ${product.badge ? `<span class="product-badge badge-${getBadgeClass(product.badge_color)}">${product.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price-row">
          <div class="product-price">
            <span class="price-current">R$ ${formatPrice(product.discount_price || product.price)}</span>
            ${product.discount_price ? `<span class="price-old">R$ ${formatPrice(product.price)}</span>` : ''}
          </div>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
            <i class="fas fa-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Adicionar ao carrinho
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.discount_price || product.price,
      image: product.image_url,
      quantity: 1
    });
  }

  saveCart();
  updateCartBadge();
  showNotification('Produto adicionado ao carrinho!');
}

// Remover do carrinho
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

// Atualizar quantidade
function updateQuantity(productId, change) {
  const item = cart.find(item => item.id === productId);
  if (!item) return;

  item.quantity += change;
  
  if (item.quantity <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    renderCart();
  }
}

// Renderizar carrinho
function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalElement = document.getElementById('cart-total');
  
  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">Seu carrinho está vazio</p>';
    cartTotalElement.textContent = 'R$ 0,00';
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">R$ ${formatPrice(item.price)}</div>
        <div class="cart-item-quantity">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
      <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartTotalElement.textContent = `R$ ${formatPrice(total)}`;
}

// Toggle carrinho
function toggleCart() {
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  
  if (!cartSidebar || !cartOverlay) return;

  cartSidebar.classList.toggle('open');
  cartOverlay.classList.toggle('active');
  
  if (cartSidebar.classList.contains('open')) {
    renderCart();
  }
}

// Fechar carrinho
function closeCart() {
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartOverlay = document.getElementById('cart-overlay');
  
  if (cartSidebar) cartSidebar.classList.remove('open');
  if (cartOverlay) cartOverlay.classList.remove('active');
}

// Finalizar compra
async function checkout() {
  if (cart.length === 0) {
    showNotification('Seu carrinho está vazio!', 'error');
    return;
  }

  const customerName = prompt('Digite seu nome:');
  if (!customerName) return;

  const customerEmail = prompt('Digite seu email:');
  if (!customerEmail) return;

  const customerPhone = prompt('Digite seu telefone (opcional):');

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        items: cart
      })
    });

    const data = await response.json();

    if (data.success) {
      showNotification('Pedido realizado com sucesso!', 'success');
      cart = [];
      saveCart();
      updateCartBadge();
      closeCart();
      
      // Redirecionar para WhatsApp
      const message = `Olá! Fiz um pedido (#${data.order_id}) no valor de R$ ${formatPrice(data.total)}`;
      const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    } else {
      showNotification('Erro ao processar pedido. Tente novamente.', 'error');
    }
  } catch (error) {
    console.error('Erro ao finalizar compra:', error);
    showNotification('Erro ao processar pedido. Tente novamente.', 'error');
  }
}

// Filtrar produtos
function filterProducts(category) {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  if (category === 'all') {
    renderProducts(products);
  } else {
    const filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    renderProducts(filtered);
  }
}

// Utilitários
function formatPrice(price) {
  return parseFloat(price).toFixed(2).replace('.', ',');
}

function getBadgeClass(color) {
  if (!color) return 'new';
  if (color.includes('FEB') || color.includes('FE')) return 'save';
  if (color.includes('394') || color.includes('39')) return 'new';
  return 'light';
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'block' : 'none';
  }
}

function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 30px;
    background: ${type === 'success' ? '#28a745' : '#dc3545'};
    color: white;
    padding: 1rem 2rem;
    border-radius: 10px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    z-index: 3000;
    animation: slideIn 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function setupEventListeners() {
  // Fechar carrinho ao clicar no overlay
  const overlay = document.getElementById('cart-overlay');
  if (overlay) {
    overlay.addEventListener('click', closeCart);
  }
}

// Abrir WhatsApp
function openWhatsApp() {
  const message = 'Olá! Gostaria de mais informações sobre os produtos.';
  const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
}

// Animações CSS
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

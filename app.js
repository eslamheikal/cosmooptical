// ============================================
// Cart Management Functions
// ============================================

/**
 * Get cart from localStorage
 * @returns {Array} Cart items array
 */
function getCart() {
  const cart = localStorage.getItem('cart');
  return cart ? JSON.parse(cart) : [];
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Cart items array
 */
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
}

/**
 * Add product to cart
 * @param {Object} product - Product object with id, name, price, image, etc.
 */
function addProductToCart(product) {
  const cart = getCart();
  const existingItem = cart.find(item => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart(cart);
  showToast('Product added to cart successfully!');
}

/**
 * Update cart badge count in header
 */
function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = totalItems;
  }
}

/**
 * Calculate total price of cart items
 * @returns {Number} Total price
 */
function calculateTotal() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return subtotal;
}

// ============================================
// Toast Notification Functions
// ============================================

/**
 * Show toast notification
 * @param {String} message - Message to display
 * @param {Number} duration - Duration in milliseconds (default: 3000)
 */
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
    }, duration);
  }
}


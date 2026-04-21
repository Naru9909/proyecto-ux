/**
 * MGSalud - Main Application JavaScript
 * Inicialización de componentes y funcionalidades
 */

// Cart Manager - Global para todas las páginas
window.CartManager = {
  storageKey: 'mgsalud_cart',

  getCart() {
    const cart = localStorage.getItem(this.storageKey);
    return cart ? JSON.parse(cart) : [];
  },

  saveCart(cart) {
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
  },

  addItem(product) {
    const cart = this.getCart();
    const existingIndex = cart.findIndex(item => item.id === product.id);

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += product.quantity || 1;
    } else {
      cart.push({ ...product, quantity: product.quantity || 1 });
    }

    this.saveCart(cart);
    this.updateUI();
    this.updateCartCount();
  },

  removeItem(productId) {
    const cart = this.getCart();
    const filtered = cart.filter(item => item.id !== productId);
    this.saveCart(filtered);
    this.updateUI();
    this.updateCartCount();
  },

  updateQuantity(productId, quantity) {
    const cart = this.getCart();
    const index = cart.findIndex(item => item.id === productId);

    if (index >= 0) {
      if (quantity <= 0) {
        cart.splice(index, 1);
      } else {
        cart[index].quantity = quantity;
      }
      this.saveCart(cart);
      this.updateUI();
      this.updateCartCount();
    }
  },

  clearCart() {
    localStorage.removeItem(this.storageKey);
    this.updateUI();
    this.updateCartCount();
  },

  getTotal() {
    const cart = this.getCart();
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
      return total + (price * item.quantity);
    }, 0);
  },

  updateCartCount() {
    const cart = this.getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countElements = document.querySelectorAll('.mg-header__cart-count');
    countElements.forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline' : 'none';
    });
  },

  updateUI() {
    // Override en cart.html si es necesario
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Owl Carousel para el banner
  const $bannerCarousel = $('.mg-banner__carousel');
  if ($bannerCarousel.length) {
    $bannerCarousel.owlCarousel({
      items: 1,
      loop: true,
      margin: 0,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      navText: [
        '<i class="fas fa-chevron-left"></i>',
        '<i class="fas fa-chevron-right"></i>'
      ]
    });
  }

  // Actualizar contador del carrito
  CartManager.updateCartCount();

  // Manejar controles de cantidad en product cards
  document.querySelectorAll('.mg-product-card__qty-btn--minus').forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.closest('.mg-product-card__quantity').querySelector('input');
      const value = parseInt(input.value) || 1;
      if (value > 1) {
        input.value = value - 1;
      }
    });
  });

  document.querySelectorAll('.mg-product-card__qty-btn--plus').forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.closest('.mg-product-card__quantity').querySelector('input');
      const value = parseInt(input.value) || 1;
      input.value = value + 1;
    });
  });

  // Botón agregar al carrito (en home y productos)
  document.querySelectorAll('.mg-product-card__add-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const card = this.closest('.mg-product-card');
      const name = card.querySelector('.mg-product-card__name').textContent;
      const brand = card.querySelector('.mg-product-card__brand').textContent;
      const price = card.querySelector('.mg-product-card__price').textContent;
      const image = card.querySelector('.mg-product-card__image').src;
      const url = card.querySelector('.mg-product-card__link').href;
      const quantity = parseInt(card.querySelector('.mg-product-card__qty-input').value) || 1;

      CartManager.addItem({
        id: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        brand,
        price,
        image,
        url,
        quantity
      });

      // Feedback visual
      this.innerHTML = '<i class="fas fa-check"></i>';
      setTimeout(() => {
        this.innerHTML = '<i class="fas fa-cart-plus"></i>';
      }, 1000);
    });
  });

  // Newsletter form
  const newsletterForm = document.querySelector('.mg-footer__newsletter');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('input[type="email"]');
      if (input.value) {
        console.log(`Newsletter subscription: ${input.value}`);
        input.value = '';
        alert('Gracias por suscribirte');
      }
    });
  }

  // Mobile menu toggle
  const menuBtn = document.querySelector('.mg-header__menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function() {
      const nav = document.querySelector('.mg-header__nav');
      if (nav) {
        nav.classList.toggle('mg-header__nav--open');
      }
    });
  }
});
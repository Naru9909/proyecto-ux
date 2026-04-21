/**
 * MG-ProductCard Component
 * Card de producto con imagen, nombre, precio y controles de cantidad
 */

class MGProductCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const image = this.getAttribute('image') || 'utils/images/producto-thumb1.jpg';
    const name = this.getAttribute('name') || 'Producto';
    const brand = this.getAttribute('brand') || '';
    const price = this.getAttribute('price') || '$0';
    const url = this.getAttribute('url') || '#';
    const id = this.getAttribute('product-id') || name.toLowerCase().replace(/\s+/g, '-');

    this.innerHTML = `
      <div class="mg-product-card">
        <a href="${url}" class="mg-product-card__link">
          <img src="${image}" alt="${name}" class="mg-product-card__image">
          <div class="mg-product-card__info">
            <span class="mg-product-card__brand">${brand}</span>
            <h4 class="mg-product-card__name">${name}</h4>
            <span class="mg-product-card__price">${price}</span>
          </div>
        </a>
        <div class="mg-product-card__actions">
          <div class="mg-product-card__quantity">
            <button class="mg-product-card__qty-btn mg-product-card__qty-btn--minus">−</button>
            <input type="number" value="1" min="1" class="mg-product-card__qty-input">
            <button class="mg-product-card__qty-btn mg-product-card__qty-btn--plus">+</button>
          </div>
          <button class="mg-product-card__add-btn">
            <i class="fas fa-cart-plus"></i>
          </button>
        </div>
      </div>
    `;

    // Botones de cantidad
    const qtyInput = this.querySelector('.mg-product-card__qty-input');
    this.querySelector('.mg-product-card__qty-btn--minus').addEventListener('click', () => {
      const val = parseInt(qtyInput.value) || 1;
      if (val > 1) qtyInput.value = val - 1;
    });
    this.querySelector('.mg-product-card__qty-btn--plus').addEventListener('click', () => {
      qtyInput.value = (parseInt(qtyInput.value) || 1) + 1;
    });

    // Agregar al carrito y redirigir
    this.querySelector('.mg-product-card__add-btn').addEventListener('click', () => {
      const quantity = parseInt(qtyInput.value) || 1;
      if (window.CartManager) {
        window.CartManager.addItem({ id, name, brand, price, image, url, quantity });
      }
      window.location.href = '/views/cart.html';
    });
  }
}

customElements.define('mg-product-card', MGProductCard);
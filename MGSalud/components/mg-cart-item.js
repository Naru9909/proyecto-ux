/**
 * MG-CartItem Component
 * Item individual dentro del carrito de compras
 */

class MGCartItem extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const image = this.getAttribute('image') || 'utils/images/producto-thumb1.jpg';
    const name = this.getAttribute('name') || 'Producto';
    const price = this.getAttribute('price') || '$0';
    const quantity = parseInt(this.getAttribute('quantity')) || 1;
    const url = this.getAttribute('url') || '#';
    const productId = this.getAttribute('product-id') || '0';

    // Calcular subtotal
    const priceNum = parseInt(price.replace(/[^0-9]/g, '')) || 0;
    const subtotal = priceNum * quantity;

    this.innerHTML = `
      <tr class="mg-cart-item" data-product-id="${productId}">
        <td class="mg-cart-item__product">
          <a href="${url}" class="mg-cart-item__link">
            <img src="${image}" alt="${name}" class="mg-cart-item__image">
            <h3 class="mg-cart-item__name">${name}</h3>
          </a>
        </td>
        <td class="mg-cart-item__quantity">
          <select class="mg-cart-item__qty-select" data-product-id="${productId}">
            ${this.generateOptions(quantity)}
          </select>
        </td>
        <td class="mg-cart-item__price">
          <span class="mg-cart-item__price-value">${price}</span>
        </td>
        <td class="mg-cart-item__subtotal">
          <span class="mg-cart-item__subtotal-value">$${subtotal.toLocaleString('es-CL')}</span>
        </td>
        <td class="mg-cart-item__actions">
          <button class="mg-cart-item__remove" data-product-id="${productId}" aria-label="Quitar producto">
            <i class="fas fa-trash-alt"></i>
          </button>
        </td>
      </tr>
    `;
  }

  generateOptions(currentQty) {
    let options = '';
    for (let i = 1; i <= 10; i++) {
      options += `<option value="${i}" ${i === currentQty ? 'selected' : ''}>${i}</option>`;
    }
    return options;
  }
}

customElements.define('mg-cart-item', MGCartItem);
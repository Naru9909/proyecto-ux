/**
 * MG-Header Component
 * Header con logo, navegación y carrito
 */

class MGHeader extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <header class="mg-header">
        <!-- Línea 1: blanca — social | logo | acciones -->
        <div class="mg-header__top">
          <div class="container">
            <div class="mg-header__top-content">
              <div class="mg-header__social">
                <a href="https://www.facebook.com/mgsalud.cl" target="_blank" aria-label="Facebook">
                  <i class="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.instagram.com/mgsalud.cl" target="_blank" aria-label="Instagram">
                  <i class="fab fa-instagram"></i>
                </a>
                <a href="https://api.whatsapp.com/send?phone=56961244406&text=Hola%20mgsalud" target="_blank" aria-label="WhatsApp">
                  <i class="fab fa-whatsapp"></i>
                </a>
              </div>
              <a href="/" class="mg-header__logo">
                <img src="/utils/images/logo.png" alt="mgsalud" class="mg-header__logo-img">
              </a>
              <div class="mg-header__actions">
                <button class="mg-header__search-btn" aria-label="Buscar">
                  <i class="fas fa-search"></i>
                </button>
                <a href="/views/cart.html" class="mg-header__cart">
                  <i class="fas fa-shopping-cart"></i>
                  <span class="mg-header__cart-count">0</span>
                </a>
                <button class="mg-header__menu-btn" aria-label="Menú">
                  <i class="fas fa-bars"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        <!-- Línea 2: celeste — navegación centrada -->
        <nav class="mg-header__nav">
          <div class="container">
            <ul class="mg-header__nav-list">
              <li><a href="/" class="mg-header__nav-link">INICIO</a></li>
              <li><a href="/views/servicios.html" class="mg-header__nav-link">SERVICIOS</a></li>
              <li><a href="/views/aranceles.html" class="mg-header__nav-link">ARANCELES</a></li>
              <li><a href="/views/fonasa.html" class="mg-header__nav-link">FONASA</a></li>
              <li><a href="https://beneficiarios.fonasa.cl/Fonasa-beneficiarios#!/login" target="_blank" class="mg-header__nav-link">COMPRAR BONO FONASA</a></li>
              <li><a href="/views/productos.html" class="mg-header__nav-link">PRODUCTOS</a></li>
              <li><a href="/views/convenios.html" class="mg-header__nav-link">CONVENIOS</a></li>
              <li><a href="/views/contact.html" class="mg-header__nav-link">CONTACTO</a></li>
            </ul>
          </div>
        </nav>
      </header>
    `;
  }
}

customElements.define('mg-header', MGHeader);
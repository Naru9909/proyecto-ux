/**
 * MG-TopBar Component
 * Barra superior con contacto y redes sociales
 */

class MGTopBar extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <div class="mg-topbar">
        <div class="container">
          <div class="mg-topbar__content">
            <a href="tel:+56961244406" class="mg-topbar__contact">
              <span>Contáctenos para agendar +56961244406</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('mg-topbar', MGTopBar);
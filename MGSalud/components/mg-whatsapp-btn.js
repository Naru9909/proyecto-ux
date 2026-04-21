/**
 * MG-WhatsAppBtn Component
 * Botón flotante de WhatsApp
 */

class MGWhatsAppBtn extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const phone = this.getAttribute('phone') || '56961244406';
    const message = this.getAttribute('message') || 'Hola mgsalud';

    this.innerHTML = `
      <a href="https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}" 
         target="_blank" 
         class="mg-whatsapp-btn"
         aria-label="Contactar por WhatsApp">
        <i class="fab fa-whatsapp"></i>
      </a>
    `;
  }
}

customElements.define('mg-whatsapp-btn', MGWhatsAppBtn);
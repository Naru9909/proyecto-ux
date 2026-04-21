/**
 * MG-ServiceCard Component
 * Cards de servicios con imagen y link a WhatsApp
 */

class MGServiceCard extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const image = this.getAttribute('image') || 'utils/images/servicios-1.png';
    const title = this.getAttribute('title') || 'Servicio';
    const link = this.getAttribute('link') || 'https://wa.link/aguiob';

    this.innerHTML = `
      <a href="${link}" target="_blank" class="mg-service-card">
        <img src="${image}" alt="${title}" class="mg-service-card__image">
        <h3 class="mg-service-card__title">${title}</h3>
      </a>
    `;
  }
}

customElements.define('mg-service-card', MGServiceCard);
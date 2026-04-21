/**
 * MG-Banner Component
 * Carousel de banners principales
 */

class MGBanner extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <div class="mg-banner">
        <div class="mg-banner__carousel owl-carousel">
          <div class="mg-banner__slide">
            <img src="utils/images/banner-1.jpg" alt="MG Salud - Banner 1">
          </div>
          <div class="mg-banner__slide">
            <img src="utils/images/banner-2.jpg" alt="MG Salud - Banner 2">
          </div>
          <div class="mg-banner__slide">
            <img src="utils/images/banner-3.jpg" alt="MG Salud - Banner 3">
          </div>
        </div>
        <div class="mg-banner__controls">
          <button class="mg-banner__prev" aria-label="Anterior">
            <i class="fas fa-chevron-left"></i>
          </button>
          <button class="mg-banner__next" aria-label="Siguiente">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    `;
  }
}

customElements.define('mg-banner', MGBanner);
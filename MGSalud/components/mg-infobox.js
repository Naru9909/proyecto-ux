/**
 * MG-InfoBox Component
 * Cajas de información: atención en box, horario, a domicilio, teléfono
 */

class MGInfoBox extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <div class="mg-infobox">
        <div class="container">
          <div class="mg-infobox__grid">
            <div class="mg-infobox__item">
              <div class="mg-infobox__icon">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div class="mg-infobox__content">
                <h4 class="mg-infobox__title">Atención en box</h4>
                <p class="mg-infobox__text">Temuco: Aldunate 719, oficina 1014 y 1015. Victoria: Av. Prat 1265. Curacautín: Yungay 125.</p>
              </div>
            </div>
            <div class="mg-infobox__item">
              <div class="mg-infobox__icon">
                <i class="fas fa-clock"></i>
              </div>
              <div class="mg-infobox__content">
                <h4 class="mg-infobox__title">Horario</h4>
                <p class="mg-infobox__text">Lunes a viernes 08:00 – 20:00 Hrs. Sábado 08:00 – 13:00 Hrs.</p>
              </div>
            </div>
            <div class="mg-infobox__item">
              <div class="mg-infobox__icon">
                <i class="fas fa-house-user"></i>
              </div>
              <div class="mg-infobox__content">
                <h4 class="mg-infobox__title">Atención a domicilio</h4>
                <p class="mg-infobox__text">En Temuco, Cajón, Vilcún, Pillanlelbún, Lautaro, Perquenco, Pua, Victoria, Traiguén, Pailahueque, Ercilla y Curacautín</p>
              </div>
            </div>
            <div class="mg-infobox__item">
              <div class="mg-infobox__icon">
                <i class="fas fa-phone-alt"></i>
              </div>
              <div class="mg-infobox__content">
                <h4 class="mg-infobox__title">Teléfono</h4>
                <p class="mg-infobox__text">Agenda una hora por llamada al 226 989 746 o por mensaje de WhatsApp al +569 6124 4406</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('mg-infobox', MGInfoBox);
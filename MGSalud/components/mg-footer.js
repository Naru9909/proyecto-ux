/**
 * MG-Footer Component
 * Footer completo con información, menú, newsletter y redes sociales
 */

class MGFooter extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <footer class="mg-footer">
        <div class="container">
          <div class="mg-footer__grid">
            <div class="mg-footer__section">
              <h5 class="mg-footer__heading">Sobre Nosotros</h5>
              <p class="mg-footer__text">Con más de 10 años de experiencia destacamos por nuestra atención a domicilio. Actualmente contamos box de atención en diferentes ciudades y alianzas en distinguidos centros médicos y Laboratorios de la IX región para entregar un servicio optimo. ¡Pronto llegamos a más regiones!</p>
            </div>
            <div class="mg-footer__section">
              <h5 class="mg-footer__heading">Contacto</h5>
              <ul class="mg-footer__contact-list">
                <li>
                  <a href="mailto:contacto@mgsalud.cl">
                    <i class="fas fa-envelope"></i> contacto@mgsalud.cl
                  </a>
                </li>
                <li>
                  <a href="tel:+56961244406">
                    <i class="fas fa-phone"></i> +56961244406
                  </a>
                </li>
                <li>
                  <a href="https://maps.google.com/maps?q=,Temuco,,Chile" target="_blank">
                    <i class="fas fa-map-marker-alt"></i> Temuco Chile
                  </a>
                </li>
              </ul>
            </div>
            <div class="mg-footer__section">
              <h5 class="mg-footer__heading">Menú</h5>
              <ul class="mg-footer__menu-list">
                <li><a href="/views/contact.html">Contacto</a></li>
              </ul>
            </div>
            <div class="mg-footer__section">
              <h5 class="mg-footer__heading">Suscríbete a Nuestro Newsletter</h5>
              <form class="mg-footer__newsletter">
                <div class="mg-footer__newsletter-form">
                  <input type="email" placeholder="Ingresa tu E-mail" class="mg-footer__newsletter-input">
                  <button type="submit" class="mg-footer__newsletter-btn">
                    <i class="fas fa-envelope"></i>
                  </button>
                </div>
                <p class="mg-footer__newsletter-text">Suscríbase a nuestra lista de email para recibir primeiro noticias y ofertas.</p>
              </form>
              <div class="mg-footer__social">
                <strong>Síguenos:</strong>
                <a href="https://www.facebook.com/mgsalud.cl" target="_blank">
                  <i class="fab fa-facebook-f"></i>
                </a>
                <a href="https://www.instagram.com/mgsalud.cl" target="_blank">
                  <i class="fab fa-instagram"></i>
                </a>
                <a href="https://api.whatsapp.com/send?phone=56961244406" target="_blank">
                  <i class="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="mg-footer__bottom">
          <div class="container">
            <div class="mg-footer__bottom-content">
              <p class="mg-footer__copyright">© 2026 mgsalud. Todos los derechos reservados.</p>
              <a href="https://jumpseller.cl/" target="_blank" class="mg-footer__credit">Desarrollado por Jumpseller</a>
              <a href="/" class="mg-footer__logo">
                <img src="utils/images/logo-footer.png" alt="mgsalud">
              </a>
              <div class="mg-footer__payments">
                <img src="utils/images/payment-visa.svg" alt="Visa">
                <img src="utils/images/payment-mastercard.svg" alt="Mastercard">
                <img src="utils/images/payment-amex.svg" alt="American Express">
                <img src="utils/images/payment-paypal.svg" alt="Paypal">
              </div>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('mg-footer', MGFooter);
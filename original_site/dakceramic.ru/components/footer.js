class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #513d28;
          position: relative;
          z-index: 1;
          color: white;
          padding: 3rem 2rem;
          text-align: center;
          width: 100%;
        }
.footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          text-align: left;
        }
        .footer-section h3 {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
          color: #e8d5c9;
        }
        .footer-section p, .footer-section a {
          color: #c9a993;
          line-height: 1.6;
          margin-bottom: 0.5rem;
        }
        .footer-section a:hover {
          color: white;
          text-decoration: underline;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        .social-links a {
          color: white;
          background: #6b513a;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .social-links a:hover {
          background: #b58f76;
          transform: translateY(-3px);
        }
        .copyright {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid #6b513a;
          color: #c9a993;
          font-size: 0.875rem;
        }
      </style>
      <footer>
        <div class="footer-content">
          <div class="footer-section">
            <h3>DAK Ceramic Studio</h3>
            <p>Гончарная студия, где каждый может открыть для себя искусство керамики и создать уникальные изделия своими руками.</p>
          </div>
          <div class="footer-section">
            <h3>Контакты</h3>
            <p><i data-feather="map-pin"></i> бульвар Космонавтов, 13, Красногорск, Московская область</p>
            <p><i data-feather="phone"></i> +7 (925) 919-47-99</p>

          </div>
          <div class="footer-section">
            <h3>Мы в соцсетях</h3>
            <div class="social-links">
              <a href="https://www.instagram.com/dakceramic" class="bg-clay-600 hover:bg-clay-500 p-3 rounded-full transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-instagram"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </a>
              <a href="https://t.me/dakceramic" class="bg-clay-600 hover:bg-clay-500 p-3 rounded-full transition-all">
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 2L11 13"></path>
        <path d="M22 2L15 22L11 13L2 9L22 2Z"></path>
    </svg>
</a>
             
              
            </div>
          </div>
        </div>
        <div class="copyright">
          <p>&copy; ${new Date().getFullYear()} DAK Ceramic Studio. Все права защищены.</p>
        </div>
      </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);
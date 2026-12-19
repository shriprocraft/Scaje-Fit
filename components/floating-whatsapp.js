(() => {
  'use strict';

  const DEFAULT_PHONE = '919944922254';
  const DEFAULT_MESSAGE = 'Hello SCAJE FIT! I would like to know more about your memberships.';
  const DEFAULT_TOOLTIP = 'Chat with SCAJE FIT';
  const DEFAULT_LOGO = 'assets/scaje-fit-logo.png';

  class FloatingWhatsApp extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const phone = (this.getAttribute('phone') || DEFAULT_PHONE).replace(/[^\d]/g, '');
      const message = this.getAttribute('message') || DEFAULT_MESSAGE;
      const tooltip = this.getAttribute('tooltip') || DEFAULT_TOOLTIP;
      const logo = this.getAttribute('logo') || DEFAULT_LOGO;
      const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `
        <style>
          *, *::before, *::after {
            box-sizing: border-box;
          }
          :host {
            position: fixed;
            right: 28px;
            bottom: 28px;
            z-index: 50;
            display: block;
            font-family: "Outfit", system-ui, -apple-system, sans-serif;
          }
          .wrap {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .tooltip {
            position: absolute;
            bottom: calc(100% + 14px);
            right: 0;
            transform: translateY(6px);
            padding: 8px 14px;
            border-radius: 10px;
            background: rgba(10, 10, 10, 0.88);
            border: 1px solid rgba(255, 255, 255, 0.16);
            -webkit-backdrop-filter: blur(12px);
            backdrop-filter: blur(12px);
            color: #fff;
            font-size: 13px;
            font-weight: 500;
            letter-spacing: 0.03em;
            white-space: nowrap;
            box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.25s cubic-bezier(.22,1,.36,1), transform 0.25s cubic-bezier(.22,1,.36,1), visibility 0.25s;
          }
          .tooltip::after {
            content: "";
            position: absolute;
            top: 100%;
            right: 32px;
            border: 6px solid transparent;
            border-top-color: rgba(10, 10, 10, 0.88);
          }
          .btn {
            position: relative;
            width: 76px;
            height: 76px;
            padding: 10px;
            border-radius: 50%;
            background:
              radial-gradient(circle at 32% 20%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 42%, transparent 64%),
              #050505;
            border: 1.5px solid rgba(255, 255, 255, 0.88);
            display: flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
            box-shadow:
              0 12px 28px rgba(0, 0, 0, 0.65),
              0 0 18px rgba(0, 255, 69, 0.42),
              0 0 36px rgba(0, 255, 69, 0.18),
              inset 0 1px 1px rgba(255, 255, 255, 0.26);
            transition: transform 0.28s cubic-bezier(.22,1,.36,1), box-shadow 0.28s cubic-bezier(.22,1,.36,1), border-color 0.28s;
            outline: none;
          }
          .btn::before {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: 50%;
            border: 1.5px solid rgba(0, 255, 69, 0.55);
            box-shadow: 0 0 14px rgba(0, 255, 69, 0.4);
            z-index: -1;
            animation: waPulse 2.8s cubic-bezier(0.24, 0, 0.38, 1) infinite;
            pointer-events: none;
          }
          .btn:hover {
            transform: scale(1.05);
            border-color: #fff;
            box-shadow:
              0 14px 32px rgba(0, 0, 0, 0.72),
              0 0 24px rgba(0, 255, 69, 0.6),
              0 0 46px rgba(0, 255, 69, 0.26),
              inset 0 1px 2px rgba(255, 255, 255, 0.34);
          }
          .btn:active {
            transform: scale(0.98);
          }
          .btn:focus-visible {
            outline: 2px solid #00FF45;
            outline-offset: 4px;
          }
          @media (hover: hover) and (pointer: fine) {
            .wrap:hover .tooltip,
            .btn:focus-visible + .tooltip {
              opacity: 1;
              visibility: visible;
              transform: translateY(0);
            }
          }
          .logo {
            width: 100%;
            height: 100%;
            object-fit: contain;
            display: block;
            pointer-events: none;
            user-select: none;
          }
          @keyframes waPulse {
            0% { transform: scale(1); opacity: 0.65; }
            75% { transform: scale(1.28); opacity: 0; }
            100% { transform: scale(1.28); opacity: 0; }
          }
          @media (max-width: 820px) {
            .btn {
              width: 62px;
              height: 62px;
              padding: 8px;
            }
            .tooltip {
              display: none;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .btn::before {
              animation: none !important;
            }
            .btn, .tooltip {
              transition: none !important;
            }
          }
        </style>
        <div class="wrap">
          <a
            class="btn"
            href="${href}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${tooltip} on WhatsApp"
          >
            <img class="logo" src="${logo}" alt="SCAJE FIT">
          </a>
          <span class="tooltip" role="tooltip">${tooltip}</span>
        </div>
      `;
    }
  }

  if (!customElements.get('floating-whatsapp')) {
    customElements.define('floating-whatsapp', FloatingWhatsApp);
  }
})();

export default function HomeScreen() {
  return (
    <>
      <style>{`
        /* ─────────────────────────────────────────────
           DESIGN SYSTEM TOKENS
        ───────────────────────────────────────────── */
        :root {
          --brand:         #4a7c6f;
          --brand-light:   #e8f0ee;
          --brand-dark:    #355c52;
          --bg:            #f5f4f1;
          --surface:       #ffffff;
          --surface-2:     #f0eeeb;
          --text-primary:  #1c1c1a;
          --text-secondary:#6b6b68;
          --text-tertiary: #9e9e9b;
          --border:        #e4e2de;
          --border-strong: #cccac6;
          --red:           #c0392b;
          --red-light:     #fdf0ee;
          --amber:         #e8a020;
          --r-sm:  8px;
          --r-md:  12px;
          --r-lg:  16px;
          --r-xl:  20px;
          --r-full:9999px;
          --shadow-sm: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
          --shadow-md: 0 4px 12px rgba(0,0,0,.08), 0 2px 4px rgba(0,0,0,.04);
          --page-h: 20px;
        }

        /* RESET */
        *, *::before, *::after { box-sizing: border-box; }

        html {
          background: var(--bg);
        }

        body {
          background: var(--bg) !important;
          color: var(--text-primary);
          font-family: 'Inter', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:ital,wght@0,500;0,600&display=swap');

        /* APP SHELL */
        .ks-app {
          position: relative;
          max-width: 430px;
          min-height: 100dvh;
          margin: 0 auto;
          background: var(--bg);
          display: flex;
          flex-direction: column;
        }

        /* TOP BAR */
        .ks-topbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          padding: 14px var(--page-h);
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ks-topbar__logo {
          width: 36px;
          height: 36px;
          border-radius: var(--r-sm);
          flex-shrink: 0;
          object-fit: cover;
        }
        .ks-topbar__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }

        /* SCROLL AREA */
        .ks-scroll {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding-bottom: 88px;
        }

        /* SECTION */
        .ks-section {
          padding: 24px var(--page-h) 0;
        }
        .ks-section + .ks-section {
          padding-top: 28px;
        }
        .ks-section--last {
          padding-bottom: 12px;
        }

        .ks-section__header {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .ks-section__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          margin: 0;
        }
        .ks-section__link {
          font-size: 13px;
          font-weight: 500;
          color: var(--brand);
          text-decoration: none;
        }

        /* WEEK NAV */
        .ks-week-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 14px;
        }
        .ks-week-nav__btn {
          width: 36px;
          height: 36px;
          border-radius: var(--r-sm);
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
        }
        .ks-week-nav__btn svg {
          width: 16px;
          height: 16px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .ks-week-nav__label {
          flex: 1;
          text-align: center;
        }
        .ks-week-nav__kw {
          font-size: 11px;
          font-weight: 700;
          color: var(--brand);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .ks-week-nav__range {
          font-size: 13px;
          color: var(--text-secondary);
        }
        .ks-week-nav__current {
          height: 36px;
          padding: 0 12px;
          border-radius: var(--r-sm);
          border: 1px solid var(--border);
          background: var(--surface);
          font-size: 11px;
          font-weight: 700;
          color: var(--text-secondary);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          white-space: nowrap;
        }

        /* EMPTY STATE */
        .ks-empty {
          background: var(--surface);
          border: 1px dashed var(--border-strong);
          border-radius: var(--r-lg);
          padding: 28px 20px;
          text-align: center;
        }
        .ks-empty__icon {
          width: 40px;
          height: 40px;
          margin: 0 auto 12px;
          background: var(--brand-light);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ks-empty__icon svg {
          width: 20px;
          height: 20px;
          stroke: var(--brand);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .ks-empty__text {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* SHOPPING CARD */
        .ks-shopping {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          padding: 16px 18px;
          display: flex;
          align-items: center;
          gap: 14px;
          cursor: pointer;
          text-decoration: none;
          color: inherit;
          box-shadow: var(--shadow-sm);
        }
        .ks-shopping__icon-wrap {
          width: 40px;
          height: 40px;
          border-radius: var(--r-md);
          background: var(--brand-light);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ks-shopping__icon-wrap svg {
          width: 20px;
          height: 20px;
          stroke: var(--brand);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .ks-shopping__label {
          font-size: 15px;
          font-weight: 500;
          color: var(--text-primary);
          flex: 1;
        }
        .ks-shopping__count {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-tertiary);
          background: var(--surface-2);
          border-radius: var(--r-full);
          padding: 3px 9px;
        }
        .ks-shopping__arrow {
          width: 16px;
          height: 16px;
          stroke: var(--text-tertiary);
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* RECIPE SCROLL */
        .ks-recipe-scroll {
          display: flex;
          gap: 14px;
          overflow-x: auto;
          padding: 2px var(--page-h) 8px;
          margin: 0 calc(-1 * var(--page-h));
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .ks-recipe-scroll::-webkit-scrollbar { display: none; }

        /* RECIPE CARD */
        .ks-recipe-card {
          flex-shrink: 0;
          width: 200px;
          background: var(--surface);
          border-radius: var(--r-xl);
          border: 1px solid var(--border);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          cursor: pointer;
        }
        .ks-recipe-card__img-wrap {
          position: relative;
          width: 100%;
          height: 130px;
          overflow: hidden;
        }
        .ks-recipe-card__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .ks-recipe-card__fav {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(255,255,255,0.88);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
        }
        .ks-recipe-card__fav svg {
          width: 14px;
          height: 14px;
          stroke: var(--amber);
          fill: var(--amber);
          stroke-width: 1.5;
        }
        .ks-recipe-card__fav--empty svg {
          fill: none;
          stroke: var(--text-tertiary);
        }
        .ks-recipe-card__body {
          padding: 12px 13px 13px;
        }
        .ks-recipe-card__variant {
          display: inline-block;
          font-size: 11px;
          font-weight: 500;
          color: var(--text-tertiary);
          background: var(--surface-2);
          border-radius: var(--r-full);
          padding: 2px 8px;
          margin-bottom: 5px;
        }
        .ks-recipe-card__name {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.35;
          margin: 0 0 10px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .ks-recipe-card__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          align-items: center;
          margin-bottom: 10px;
        }

        /* CHIPS */
        .ks-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          font-weight: 500;
          border-radius: var(--r-full);
          padding: 3px 8px;
          line-height: 1.3;
        }
        .ks-chip--diff {
          background: #e6f2ef;
          color: var(--brand-dark);
        }
        .ks-chip--meta {
          background: var(--surface-2);
          color: var(--text-secondary);
        }
        .ks-chip svg {
          width: 11px;
          height: 11px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.75;
          flex-shrink: 0;
        }

        /* PLAN BUTTON */
        .ks-plan-btn {
          width: 100%;
          height: 32px;
          border-radius: var(--r-sm);
          border: 1.5px solid var(--brand);
          background: transparent;
          color: var(--brand);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, color 0.15s;
        }
        .ks-plan-btn:active {
          background: var(--brand);
          color: #fff;
        }

        /* BOTTOM NAV */
        .ks-bottomnav {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 430px;
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 10px 0 max(14px, env(safe-area-inset-bottom));
          display: flex;
          align-items: stretch;
          z-index: 200;
        }
        .ks-nav-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          text-decoration: none;
          color: var(--text-tertiary);
        }
        .ks-nav-item--active {
          color: var(--brand);
        }
        .ks-nav-item__icon {
          width: 22px;
          height: 22px;
        }
        .ks-nav-item__icon svg {
          width: 22px;
          height: 22px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .ks-nav-item--active .ks-nav-item__icon svg path.home-fill {
          fill: var(--brand);
          stroke: var(--brand);
        }
        .ks-nav-item__label {
          font-size: 11px;
          font-weight: 500;
        }
      `}</style>

      <div className="ks-app">

        {/* TOP BAR */}
        <header className="ks-topbar">
          <img
            className="ks-topbar__logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-512x512-WrI3tdHNsk4tBobzNWMVE4c6ybyFun.png"
            alt="Meine Kochsammlung Logo"
          />
          <span className="ks-topbar__title">Meine Kochsammlung</span>
        </header>

        {/* SCROLL AREA */}
        <main className="ks-scroll">

          {/* ── GEPLANTE REZEPTE ── */}
          <section className="ks-section">
            <div className="ks-section__header">
              <h2 className="ks-section__title">Geplante Rezepte</h2>
            </div>

            <nav className="ks-week-nav" aria-label="Wochenauswahl">
              <button className="ks-week-nav__btn" aria-label="Vorherige Woche">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <div className="ks-week-nav__label">
                <div className="ks-week-nav__kw">KW&nbsp;14</div>
                <div className="ks-week-nav__range">30.03.&nbsp;&ndash;&nbsp;05.04.</div>
              </div>

              <button className="ks-week-nav__btn" aria-label="Nächste Woche">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <button className="ks-week-nav__current" aria-label="Zur aktuellen Woche">
                Aktuell
              </button>
            </nav>

            <div className="ks-empty" role="status">
              <div className="ks-empty__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <p className="ks-empty__text">Keine Rezepte für diese Woche geplant.</p>
            </div>
          </section>

          {/* ── EINKAUFSLISTE ── */}
          <section className="ks-section">
            <div className="ks-section__header">
              <h2 className="ks-section__title">Einkaufsliste</h2>
            </div>

            <a href="#einkaufsliste" className="ks-shopping">
              <div className="ks-shopping__icon-wrap" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <span className="ks-shopping__label">Einkaufsliste</span>
              <span className="ks-shopping__count">0 Artikel</span>
              <svg className="ks-shopping__arrow" viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          </section>

          {/* ── ZULETZT HINZUGEFÜGT ── */}
          <section className="ks-section ks-section--last">
            <div className="ks-section__header">
              <h2 className="ks-section__title">Zuletzt hinzugefügt</h2>
              <a href="#collection" className="ks-section__link">Alle</a>
            </div>

            <div className="ks-recipe-scroll" role="list" aria-label="Zuletzt hinzugefügte Rezepte">

              {/* Card 1 */}
              <article className="ks-recipe-card" role="listitem" tabIndex={0}>
                <div className="ks-recipe-card__img-wrap">
                  <img
                    className="ks-recipe-card__img"
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.09.03-ZvTTJpPrpsHLbRBZm2i1OXVxq1uHLF.png"
                    alt="Flammkuchen mit Kürbis"
                    loading="lazy"
                  />
                  <button
                    className="ks-recipe-card__fav"
                    aria-label="Als Favorit markiert"
                    aria-pressed="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </button>
                </div>
                <div className="ks-recipe-card__body">
                  <span className="ks-recipe-card__variant">Kürbis</span>
                  <h3 className="ks-recipe-card__name">Flammkuchen</h3>
                  <div className="ks-recipe-card__meta">
                    <span className="ks-chip ks-chip--diff">Leicht</span>
                    <span className="ks-chip ks-chip--meta">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      25 min
                    </span>
                    <span className="ks-chip ks-chip--meta">2 Port.</span>
                  </div>
                  <button className="ks-plan-btn">Planen</button>
                </div>
              </article>

              {/* Card 2 */}
              <article className="ks-recipe-card" role="listitem" tabIndex={0}>
                <div className="ks-recipe-card__img-wrap">
                  <img
                    className="ks-recipe-card__img"
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.10.09-Tc1YVxzLITKq7LkGUOF6SltMwsiSiv.png"
                    alt="Apfel Zimt-Muffins"
                    loading="lazy"
                  />
                  <button
                    className="ks-recipe-card__fav ks-recipe-card__fav--empty"
                    aria-label="Als Favorit markieren"
                    aria-pressed="false"
                  >
                    <svg viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </button>
                </div>
                <div className="ks-recipe-card__body">
                  <span className="ks-recipe-card__variant">Normal</span>
                  <h3 className="ks-recipe-card__name">Apfel Zimt-Muffins</h3>
                  <div className="ks-recipe-card__meta">
                    <span className="ks-chip ks-chip--diff">Leicht</span>
                    <span className="ks-chip ks-chip--meta">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      40 min
                    </span>
                    <span className="ks-chip ks-chip--meta">12 Port.</span>
                  </div>
                  <button className="ks-plan-btn">Planen</button>
                </div>
              </article>

              {/* Card 3 */}
              <article className="ks-recipe-card" role="listitem" tabIndex={0}>
                <div className="ks-recipe-card__img-wrap">
                  <img
                    className="ks-recipe-card__img"
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.09.06-2-PqLixoHVP9LAnmrHVe7x1iNPbKE60e.png"
                    alt="Big Mac Salat"
                    loading="lazy"
                  />
                  <button
                    className="ks-recipe-card__fav"
                    aria-label="Als Favorit markiert"
                    aria-pressed="true"
                  >
                    <svg viewBox="0 0 24 24">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </button>
                </div>
                <div className="ks-recipe-card__body">
                  <span className="ks-recipe-card__variant">Normal</span>
                  <h3 className="ks-recipe-card__name">Big Mac Salat</h3>
                  <div className="ks-recipe-card__meta">
                    <span className="ks-chip ks-chip--diff">Leicht</span>
                    <span className="ks-chip ks-chip--meta">
                      <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      15 min
                    </span>
                    <span className="ks-chip ks-chip--meta">2 Port.</span>
                  </div>
                  <button className="ks-plan-btn">Planen</button>
                </div>
              </article>

            </div>
          </section>

        </main>

        {/* BOTTOM NAV */}
        <nav className="ks-bottomnav" aria-label="Hauptnavigation">
          <a href="#home" className="ks-nav-item ks-nav-item--active" aria-current="page">
            <span className="ks-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  className="home-fill"
                  d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z"
                  style={{ fill: "var(--brand)", stroke: "var(--brand)" }}
                />
                <polyline points="9 21 9 12 15 12 15 21" style={{ stroke: "#fff" }} />
              </svg>
            </span>
            <span className="ks-nav-item__label">Home</span>
          </a>

          <a href="#collection" className="ks-nav-item">
            <span className="ks-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </span>
            <span className="ks-nav-item__label">Collection</span>
          </a>

          <a href="#profil" className="ks-nav-item">
            <span className="ks-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <span className="ks-nav-item__label">Profil</span>
          </a>
        </nav>

      </div>
    </>
  )
}

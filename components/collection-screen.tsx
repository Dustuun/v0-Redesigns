export default function CollectionScreen() {
  return (
    <>
      <style>{`
        /* ─────────────────────────────────────────────
           DESIGN TOKENS — verbatim from Home screen
        ───────────────────────────────────────────── */
        :root {
          --brand:          #4a7c6f;
          --brand-light:    #e8f0ee;
          --brand-dark:     #355c52;
          --bg:             #f5f4f1;
          --surface:        #ffffff;
          --surface-2:      #f0eeeb;
          --text-primary:   #1c1c1a;
          --text-secondary: #6b6b68;
          --text-tertiary:  #9e9e9b;
          --border:         #e4e2de;
          --border-strong:  #cccac6;
          --amber:          #e8a020;
          --r-sm:   8px;
          --r-md:   12px;
          --r-lg:   16px;
          --r-xl:   20px;
          --r-full: 9999px;
          --shadow-sm: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
          --shadow-md: 0 4px 12px rgba(0,0,0,.08), 0 2px 4px rgba(0,0,0,.04);
          --page-h: 20px;
        }

        *, *::before, *::after { box-sizing: border-box; }
        html { background: var(--bg); }
        body {
          background: var(--bg) !important;
          color: var(--text-primary);
          font-family: 'Inter', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
          margin: 0;
        }

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:wght@500;600&display=swap');

        /* ── APP SHELL ── */
        .col-app {
          position: relative;
          max-width: 430px;
          min-height: 100dvh;
          margin: 0 auto;
          background: var(--bg);
          display: flex;
          flex-direction: column;
        }

        /* ── TOP BAR — identical to Home ── */
        .col-topbar {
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
        .col-topbar__logo {
          width: 36px;
          height: 36px;
          border-radius: var(--r-sm);
          flex-shrink: 0;
          object-fit: cover;
        }
        .col-topbar__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }

        /* ── SCROLL AREA ── */
        .col-scroll {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding-bottom: 96px;
        }

        /* ── TOOLBAR ── */
        .col-toolbar {
          padding: 20px var(--page-h) 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* search row */
        .col-search-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .col-search-field {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
        }
        .col-search-field__icon {
          position: absolute;
          left: 13px;
          width: 15px;
          height: 15px;
          stroke: var(--text-tertiary);
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
          pointer-events: none;
          flex-shrink: 0;
        }
        .col-search-input {
          width: 100%;
          height: 44px;
          padding: 0 14px 0 37px;
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          background: var(--surface);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          color: var(--text-primary);
          box-shadow: var(--shadow-sm);
          outline: none;
          -webkit-appearance: none;
          transition: border-color 0.15s;
        }
        .col-search-input::placeholder {
          color: var(--text-tertiary);
        }
        .col-search-input:focus {
          border-color: var(--brand);
        }

        /* favorites-only filter button */
        .col-fav-toggle {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          background: var(--surface);
          box-shadow: var(--shadow-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: border-color 0.15s, background 0.15s;
        }
        .col-fav-toggle svg {
          width: 18px;
          height: 18px;
          stroke: var(--text-tertiary);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .col-fav-toggle--on {
          border-color: #eacc6a;
          background: #fffbee;
        }
        .col-fav-toggle--on svg {
          stroke: var(--amber);
          fill: var(--amber);
        }

        /* heading + filter pill row */
        .col-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .col-heading {
          font-family: 'Lora', Georgia, serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          margin: 0;
          line-height: 1.2;
        }
        .col-heading__count {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-tertiary);
          letter-spacing: 0;
          margin-left: 5px;
        }
        .col-filter-pill {
          height: 32px;
          padding: 0 12px;
          border-radius: var(--r-full);
          border: 1px solid var(--border);
          background: var(--surface);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
          box-shadow: var(--shadow-sm);
          white-space: nowrap;
          transition: border-color 0.15s, color 0.15s;
        }
        .col-filter-pill svg {
          width: 13px;
          height: 13px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .col-filter-pill:active {
          border-color: var(--brand);
          color: var(--brand);
        }

        /* ── RECIPE LIST ── */
        .col-list {
          list-style: none;
          margin: 16px 0 0;
          padding: 0 var(--page-h);
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .col-list__item {
          padding: 0;
          margin: 0;
        }

        /* ── RECIPE CARD ── */
        .col-card {
          background: var(--surface);
          border-radius: var(--r-xl);
          border: 1px solid var(--border);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          cursor: pointer;
          display: block;
          text-decoration: none;
          color: inherit;
        }

        /* image */
        .col-card__img-wrap {
          position: relative;
          width: 100%;
          height: 186px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .col-card__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        .col-card:hover .col-card__img {
          transform: scale(1.025);
        }

        /* difficulty badge bottom-left of image */
        .col-card__badge {
          position: absolute;
          bottom: 10px;
          left: 12px;
          height: 22px;
          padding: 0 9px;
          border-radius: var(--r-full);
          background: rgba(255,255,255,0.93);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: var(--brand-dark);
          display: inline-flex;
          align-items: center;
        }

        /* body */
        .col-card__body {
          padding: 13px 15px 14px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        /* title row */
        .col-card__title-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
        }
        .col-card__name {
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.3;
          margin: 0;
          letter-spacing: -0.01em;
          flex: 1;
        }
        .col-card__variant {
          flex-shrink: 0;
          margin-top: 2px;
          font-size: 11px;
          font-weight: 500;
          color: var(--text-tertiary);
          background: var(--surface-2);
          border-radius: var(--r-full);
          padding: 3px 9px;
          white-space: nowrap;
        }

        /* meta chips — same .ks-chip system as Home */
        .col-card__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          align-items: center;
        }
        .col-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 500;
          border-radius: var(--r-full);
          padding: 3px 8px;
          line-height: 1.3;
        }
        .col-chip--diff {
          background: #e6f2ef;
          color: var(--brand-dark);
        }
        .col-chip--meta {
          background: var(--surface-2);
          color: var(--text-secondary);
        }
        .col-chip svg {
          width: 11px;
          height: 11px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.75;
          flex-shrink: 0;
        }

        /* action row */
        .col-card__actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* favorite button */
        .col-card__fav {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: var(--r-sm);
          border: 1px solid var(--border);
          background: var(--surface-2);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: border-color 0.15s, background 0.15s;
        }
        .col-card__fav svg {
          width: 16px;
          height: 16px;
          stroke: var(--text-tertiary);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .col-card__fav--on {
          border-color: #eacc6a;
          background: #fffbee;
        }
        .col-card__fav--on svg {
          stroke: var(--amber);
          fill: var(--amber);
        }

        /* plan button — same border style as Home ks-plan-btn */
        .col-card__plan {
          flex: 1;
          height: 38px;
          border-radius: var(--r-sm);
          border: 1.5px solid var(--brand);
          background: transparent;
          color: var(--brand);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, color 0.15s;
        }
        .col-card__plan:active {
          background: var(--brand);
          color: #fff;
        }

        /* ── FAB ── */
        .col-fab {
          position: fixed;
          bottom: calc(64px + max(16px, env(safe-area-inset-bottom)));
          right: max(20px, calc(50vw - 215px + 20px));
          z-index: 150;
          height: 48px;
          padding: 0 20px;
          border-radius: var(--r-full);
          background: var(--brand);
          color: #fff;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 7px;
          box-shadow: 0 4px 16px rgba(74,124,111,0.35), var(--shadow-md);
          white-space: nowrap;
          transition: background 0.15s;
        }
        .col-fab:active { background: var(--brand-dark); }
        .col-fab svg {
          width: 18px;
          height: 18px;
          stroke: #fff;
          fill: none;
          stroke-width: 2.5;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* ── BOTTOM NAV — identical to Home ── */
        .col-bottomnav {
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
        .col-nav-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          text-decoration: none;
          color: var(--text-tertiary);
        }
        .col-nav-item--active {
          color: var(--brand);
        }
        .col-nav-item__icon {
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .col-nav-item__icon svg {
          width: 22px;
          height: 22px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .col-nav-item__label {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 500;
        }
      `}</style>

      <div className="col-app">

        {/* ── TOP BAR ── */}
        <header className="col-topbar">
          <img
            className="col-topbar__logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-512x512-WrI3tdHNsk4tBobzNWMVE4c6ybyFun.png"
            alt="Meine Kochsammlung Logo"
          />
          <span className="col-topbar__title">Meine Kochsammlung</span>
        </header>

        {/* ── SCROLLABLE CONTENT ── */}
        <main className="col-scroll">

          <div className="col-toolbar">

            {/* Search + favorites filter */}
            <div className="col-search-row">
              <div className="col-search-field">
                <svg className="col-search-field__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  className="col-search-input"
                  type="search"
                  placeholder="Rezept, Variante oder Zutat suchen"
                  aria-label="Sammlung durchsuchen"
                />
              </div>
              <button
                className="col-fav-toggle"
                aria-label="Nur Favoriten anzeigen"
                aria-pressed="false"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>

            {/* Collection heading + filter toggle */}
            <div className="col-meta-row">
              <h1 className="col-heading">
                Deine Sammlung
                <span className="col-heading__count">(16)</span>
              </h1>
              <button className="col-filter-pill" aria-label="Filter anzeigen">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                  <line x1="11" y1="18" x2="13" y2="18" />
                </svg>
                Filter
              </button>
            </div>

          </div>

          {/* ── RECIPE LIST ── */}
          <ul className="col-list" role="list" aria-label="Rezeptsammlung">

            {/* ── CARD 1: Flammkuchen ── */}
            <li className="col-list__item" role="listitem">
              <article className="col-card" tabIndex={0} aria-label="Flammkuchen, Variante Kürbis">
                <div className="col-card__img-wrap">
                  <img
                    className="col-card__img"
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.09.03-ZvTTJpPrpsHLbRBZm2i1OXVxq1uHLF.png"
                    alt="Flammkuchen mit Kürbisbelag"
                    loading="lazy"
                  />
                  <span className="col-card__badge">Leicht</span>
                </div>
                <div className="col-card__body">
                  <div className="col-card__title-row">
                    <h2 className="col-card__name">Flammkuchen</h2>
                    <span className="col-card__variant">Kürbis</span>
                  </div>
                  <div className="col-card__meta">
                    <span className="col-chip col-chip--meta">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      25 min
                    </span>
                    <span className="col-chip col-chip--meta">2 Port.</span>
                  </div>
                  <div className="col-card__actions">
                    <button
                      className="col-card__fav col-card__fav--on"
                      aria-label="Aus Favoriten entfernen"
                      aria-pressed="true"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                    <button className="col-card__plan">Planen</button>
                  </div>
                </div>
              </article>
            </li>

            {/* ── CARD 2: Big Mac Salat ── */}
            <li className="col-list__item" role="listitem">
              <article className="col-card" tabIndex={0} aria-label="Big Mac Salat, Variante Normal">
                <div className="col-card__img-wrap">
                  <img
                    className="col-card__img"
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.09.06-2-PqLixoHVP9LAnmrHVe7x1iNPbKE60e.png"
                    alt="Big Mac Salat"
                    loading="lazy"
                  />
                  <span className="col-card__badge">Leicht</span>
                </div>
                <div className="col-card__body">
                  <div className="col-card__title-row">
                    <h2 className="col-card__name">Big Mac Salat</h2>
                    <span className="col-card__variant">Normal</span>
                  </div>
                  <div className="col-card__meta">
                    <span className="col-chip col-chip--meta">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      15 min
                    </span>
                    <span className="col-chip col-chip--meta">2 Port.</span>
                  </div>
                  <div className="col-card__actions">
                    <button
                      className="col-card__fav col-card__fav--on"
                      aria-label="Aus Favoriten entfernen"
                      aria-pressed="true"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                    <button className="col-card__plan">Planen</button>
                  </div>
                </div>
              </article>
            </li>

            {/* ── CARD 3: Apfel Zimt-Muffins ── */}
            <li className="col-list__item" role="listitem">
              <article className="col-card" tabIndex={0} aria-label="Apfel Zimt-Muffins, Variante Normal (Basis)">
                <div className="col-card__img-wrap">
                  <img
                    className="col-card__img"
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.10.09-Tc1YVxzLITKq7LkGUOF6SltMwsiSiv.png"
                    alt="Apfel Zimt-Muffins"
                    loading="lazy"
                  />
                  <span className="col-card__badge">Leicht</span>
                </div>
                <div className="col-card__body">
                  <div className="col-card__title-row">
                    <h2 className="col-card__name">Apfel Zimt-Muffins</h2>
                    <span className="col-card__variant">Normal</span>
                  </div>
                  <div className="col-card__meta">
                    <span className="col-chip col-chip--meta">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      40 min
                    </span>
                    <span className="col-chip col-chip--meta">12 Port.</span>
                  </div>
                  <div className="col-card__actions">
                    <button
                      className="col-card__fav"
                      aria-label="Als Favorit markieren"
                      aria-pressed="false"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                    <button className="col-card__plan">Planen</button>
                  </div>
                </div>
              </article>
            </li>

          </ul>
        </main>

        {/* ── FAB ── */}
        <button className="col-fab" aria-label="Neues Rezept hinzufügen">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Rezept hinzufügen
        </button>

        {/* ── BOTTOM NAV ── */}
        <nav className="col-bottomnav" aria-label="Hauptnavigation">

          <a href="#home" className="col-nav-item" aria-label="Home">
            <span className="col-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <span className="col-nav-item__label">Home</span>
          </a>

          <a
            href="#collection"
            className="col-nav-item col-nav-item--active"
            aria-current="page"
            aria-label="Collection"
          >
            <span className="col-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                {/* filled book icon for active state */}
                <path
                  d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                  fill="var(--brand)"
                  stroke="var(--brand)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="col-nav-item__label">Collection</span>
          </a>

          <a href="#profil" className="col-nav-item" aria-label="Profil">
            <span className="col-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <span className="col-nav-item__label">Profil</span>
          </a>

        </nav>
      </div>
    </>
  )
}

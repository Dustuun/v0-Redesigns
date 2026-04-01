export default function RecipeDetailScreen() {
  return (
    <>
      <style>{`
        /* ─────────────────────────────────────────────
           DESIGN TOKENS — verbatim from Home / Collection / Profile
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
          --red:            #c0392b;
          --red-light:      #fdf0ee;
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
        .rd-app {
          position: relative;
          max-width: 430px;
          min-height: 100dvh;
          margin: 0 auto;
          background: var(--bg);
          display: flex;
          flex-direction: column;
        }

        /* ── TOP BAR — identical to Home / Collection / Profile ── */
        .rd-topbar {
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
        .rd-topbar__logo {
          width: 36px;
          height: 36px;
          border-radius: var(--r-sm);
          flex-shrink: 0;
          object-fit: cover;
        }
        .rd-topbar__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          flex: 1;
        }
        .rd-topbar__back {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: var(--brand);
          text-decoration: none;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          flex-shrink: 0;
        }
        .rd-topbar__back svg {
          width: 16px;
          height: 16px;
          stroke: var(--brand);
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* ── SCROLL AREA ── */
        .rd-scroll {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding-bottom: 96px;
        }

        /* ── HERO IMAGE ── */
        .rd-hero {
          width: 100%;
          height: 260px;
          overflow: hidden;
          background: var(--surface-2);
          flex-shrink: 0;
          position: relative;
        }
        .rd-hero__img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        /* subtle bottom scrim so the hero meets the white content cleanly */
        .rd-hero::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 48px;
          background: linear-gradient(to bottom, transparent, var(--bg));
          pointer-events: none;
        }

        /* ── CONTENT STACK ── */
        .rd-stack {
          padding: 0 var(--page-h) 12px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* ── TITLE BLOCK ── */
        .rd-title-block {
          padding-top: 4px;
        }
        .rd-title {
          font-family: 'Lora', Georgia, serif;
          font-size: 26px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin: 0 0 10px;
        }
        .rd-meta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
        }
        /* reuse same chip system as Home / Collection */
        .rd-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 500;
          border-radius: var(--r-full);
          padding: 3px 9px;
          line-height: 1.3;
        }
        .rd-chip--diff {
          background: #e6f2ef;
          color: var(--brand-dark);
        }
        .rd-chip--meta {
          background: var(--surface-2);
          color: var(--text-secondary);
        }
        .rd-chip svg {
          width: 11px;
          height: 11px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.75;
          flex-shrink: 0;
        }

        /* ── ACTION ROW ── */
        .rd-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* Planen — primary brand button (same language as col-card__plan) */
        .rd-action-plan {
          flex: 1;
          height: 44px;
          border-radius: var(--r-lg);
          border: 1.5px solid var(--brand);
          background: var(--brand);
          color: #fff;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          transition: background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .rd-action-plan:active { background: var(--brand-dark); border-color: var(--brand-dark); }
        .rd-action-plan svg {
          width: 16px;
          height: 16px;
          stroke: #fff;
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* Icon-only utility buttons — favorite & edit */
        .rd-action-icon {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          background: var(--surface);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: border-color 0.15s, background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .rd-action-icon svg {
          width: 18px;
          height: 18px;
          stroke: var(--text-secondary);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        /* Favorite active */
        .rd-action-icon--fav-on {
          border-color: #eacc6a;
          background: #fffbee;
        }
        .rd-action-icon--fav-on svg {
          stroke: var(--amber);
          fill: var(--amber);
        }

        /* Delete — destructive, isolated on the right */
        .rd-action-delete {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: var(--r-lg);
          border: 1px solid transparent;
          background: var(--red-light);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .rd-action-delete:active { background: #f5dbd8; }
        .rd-action-delete svg {
          width: 18px;
          height: 18px;
          stroke: var(--red);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        /* ── SECTION LABEL — same uppercase style as Profile ── */
        .rd-section-label {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin: 0 0 10px;
        }

        /* ── SECTION HEADING — same Lora style as Home / Collection ── */
        .rd-section-title {
          font-family: 'Lora', Georgia, serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          margin: 0 0 14px;
        }

        /* ── VARIANT SELECTOR ── */
        .rd-variant-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .rd-variant-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          flex-shrink: 0;
        }
        .rd-variant-select {
          flex: 1;
          height: 42px;
          padding: 0 14px;
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          background: var(--surface);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          color: var(--text-primary);
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239e9e9b' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          padding-right: 36px;
          outline: none;
          box-shadow: var(--shadow-sm);
          cursor: pointer;
          transition: border-color 0.15s;
        }
        .rd-variant-select:focus { border-color: var(--brand); }

        /* ── PORTION CONTROL ── */
        .rd-portion-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .rd-portion-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          flex-shrink: 0;
        }
        .rd-portion-controls {
          display: flex;
          align-items: center;
          gap: 0;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }
        .rd-portion-btn {
          width: 46px;
          height: 46px;
          border: none;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-secondary);
          font-size: 20px;
          font-weight: 400;
          line-height: 1;
          transition: background 0.12s;
          -webkit-tap-highlight-color: transparent;
          flex-shrink: 0;
        }
        .rd-portion-btn:active { background: var(--surface-2); }
        .rd-portion-btn svg {
          width: 18px;
          height: 18px;
          stroke: var(--text-secondary);
          fill: none;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .rd-portion-divider {
          width: 1px;
          height: 22px;
          background: var(--border);
          flex-shrink: 0;
        }
        .rd-portion-value {
          width: 52px;
          text-align: center;
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          font-family: 'Inter', system-ui, sans-serif;
          flex-shrink: 0;
        }

        /* ── NUTRITION GRID ── */
        .rd-nutrition-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .rd-nutrition-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          padding: 14px 16px;
          box-shadow: var(--shadow-sm);
        }
        .rd-nutrition-card__label {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-tertiary);
          letter-spacing: 0.03em;
          margin-bottom: 6px;
        }
        .rd-nutrition-card__value {
          font-family: 'Lora', Georgia, serif;
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1;
          letter-spacing: -0.02em;
        }
        .rd-nutrition-card__unit {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 12px;
          font-weight: 400;
          color: var(--text-tertiary);
          margin-left: 3px;
        }

        /* ── INGREDIENT LIST ── */
        .rd-ingredient-list {
          list-style: none;
          margin: 0;
          padding: 0;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }
        .rd-ingredient-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 18px;
          gap: 16px;
        }
        .rd-ingredient-row + .rd-ingredient-row {
          border-top: 1px solid var(--border);
        }
        .rd-ingredient-row__name {
          font-size: 14px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.4;
          flex: 1;
          min-width: 0;
        }
        .rd-ingredient-row__amount {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ── STEP CARDS ── */
        .rd-steps {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .rd-step-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }
        .rd-step-card__head {
          padding: 14px 18px 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .rd-step-card__num {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--brand-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
          color: var(--brand);
          flex-shrink: 0;
          letter-spacing: 0;
        }
        .rd-step-card__label {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }
        .rd-step-card__text {
          padding: 10px 18px 14px;
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-primary);
          margin: 0;
        }
        /* Inline ingredient references inside a step */
        .rd-step-ingredients {
          margin: 0 18px 14px;
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          overflow: hidden;
          background: var(--surface-2);
        }
        .rd-step-ing-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 14px;
          gap: 16px;
        }
        .rd-step-ing-row + .rd-step-ing-row {
          border-top: 1px solid var(--border);
        }
        .rd-step-ing-row__name {
          font-size: 13px;
          color: var(--text-secondary);
          flex: 1;
        }
        .rd-step-ing-row__amount {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ── BOTTOM NAV — verbatim from Home / Collection / Profile ── */
        .rd-bottomnav {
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
        .rd-nav-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          text-decoration: none;
          color: var(--text-tertiary);
        }
        .rd-nav-item--active { color: var(--brand); }
        .rd-nav-item__icon {
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .rd-nav-item__icon svg {
          width: 22px;
          height: 22px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .rd-nav-item__label {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 500;
        }
      `}</style>

      <div className="rd-app">

        {/* ── TOP BAR ── */}
        <header className="rd-topbar">
          <img
            className="rd-topbar__logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-512x512-WrI3tdHNsk4tBobzNWMVE4c6ybyFun.png"
            alt="Meine Kochsammlung Logo"
          />
          <span className="rd-topbar__title">Meine Kochsammlung</span>
          <button className="rd-topbar__back" aria-label="Zurück zur Sammlung">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Zurück
          </button>
        </header>

        {/* ── SCROLLABLE CONTENT ── */}
        <main className="rd-scroll">

          {/* ── HERO IMAGE ── */}
          <div className="rd-hero">
            <img
              className="rd-hero__img"
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.10.09-Tc1YVxzLITKq7LkGUOF6SltMwsiSiv.png"
              alt="Apfel Zimt-Muffins"
            />
          </div>

          <div className="rd-stack">

            {/* ── TITLE BLOCK ── */}
            <div className="rd-title-block">
              <h1 className="rd-title">Apfel Zimt-Muffins</h1>
              <div className="rd-meta-row">
                <span className="rd-chip rd-chip--diff">Leicht</span>
                <span className="rd-chip rd-chip--meta">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  40 min
                </span>
                <span className="rd-chip rd-chip--meta">12 Port.</span>
              </div>
            </div>

            {/* ── ACTION ROW ── */}
            <div className="rd-actions">
              {/* Primary: Planen */}
              <button className="rd-action-plan" type="button">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Planen
              </button>

              {/* Secondary: Favorit */}
              <button
                className="rd-action-icon rd-action-icon--fav-on"
                type="button"
                aria-label="Aus Favoriten entfernen"
                aria-pressed="true"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>

              {/* Neutral: Bearbeiten */}
              <button
                className="rd-action-icon"
                type="button"
                aria-label="Rezept bearbeiten"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>

              {/* Destructive: Löschen */}
              <button
                className="rd-action-delete"
                type="button"
                aria-label="Rezept löschen"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              </button>
            </div>

            {/* ── VARIANT SELECTOR ── */}
            <div>
              <p className="rd-section-label">Variante</p>
              <div className="rd-variant-row">
                <label htmlFor="rd-variant" className="rd-variant-label">Variante</label>
                <select id="rd-variant" className="rd-variant-select" aria-label="Variante auswählen">
                  <option>Normal (Basis)</option>
                  <option>Mit Nüssen</option>
                  <option>Glutenfrei</option>
                </select>
              </div>
            </div>

            {/* ── PORTION CONTROL ── */}
            <div>
              <p className="rd-section-label">Portionen</p>
              <div className="rd-portion-row">
                <span className="rd-portion-label">Portionen</span>
                <div className="rd-portion-controls" role="group" aria-label="Portionenanzahl anpassen">
                  <button
                    className="rd-portion-btn"
                    type="button"
                    aria-label="Portion verringern"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                  <div className="rd-portion-divider" aria-hidden="true" />
                  <div
                    className="rd-portion-value"
                    role="status"
                    aria-live="polite"
                    aria-label="12 Portionen"
                  >12</div>
                  <div className="rd-portion-divider" aria-hidden="true" />
                  <button
                    className="rd-portion-btn"
                    type="button"
                    aria-label="Portion erhöhen"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* ── NÄHRWERTE ── */}
            <div>
              <h2 className="rd-section-title">Nährwerte – gesamt für 1 Portion</h2>
              <div className="rd-nutrition-grid">
                <div className="rd-nutrition-card">
                  <div className="rd-nutrition-card__label">kcal</div>
                  <div className="rd-nutrition-card__value">322</div>
                </div>
                <div className="rd-nutrition-card">
                  <div className="rd-nutrition-card__label">Protein</div>
                  <div className="rd-nutrition-card__value">5<span className="rd-nutrition-card__unit">g</span></div>
                </div>
                <div className="rd-nutrition-card">
                  <div className="rd-nutrition-card__label">Kohlenhydrate</div>
                  <div className="rd-nutrition-card__value">18<span className="rd-nutrition-card__unit">g</span></div>
                </div>
                <div className="rd-nutrition-card">
                  <div className="rd-nutrition-card__label">Fett</div>
                  <div className="rd-nutrition-card__value">36<span className="rd-nutrition-card__unit">g</span></div>
                </div>
              </div>
            </div>

            {/* ── ZUTATEN ── */}
            <div>
              <h2 className="rd-section-title">Zutaten</h2>
              <ul className="rd-ingredient-list" aria-label="Zutatenliste">
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Apfel</span>
                  <span className="rd-ingredient-row__amount">1 Stk.</span>
                </li>
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Zimt</span>
                  <span className="rd-ingredient-row__amount">2 TL</span>
                </li>
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Butter</span>
                  <span className="rd-ingredient-row__amount">225 g</span>
                </li>
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Zucker</span>
                  <span className="rd-ingredient-row__amount">210 g</span>
                </li>
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Eier</span>
                  <span className="rd-ingredient-row__amount">3 Stk.</span>
                </li>
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Joghurt</span>
                  <span className="rd-ingredient-row__amount">100 g</span>
                </li>
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Mehl</span>
                  <span className="rd-ingredient-row__amount">280 g</span>
                </li>
                <li className="rd-ingredient-row">
                  <span className="rd-ingredient-row__name">Backpulver</span>
                  <span className="rd-ingredient-row__amount">2 TL</span>
                </li>
              </ul>
            </div>

            {/* ── ZUBEREITUNG ── */}
            <div>
              <h2 className="rd-section-title">Zubereitung</h2>
              <div className="rd-steps">

                {/* Schritt 1 */}
                <div className="rd-step-card">
                  <div className="rd-step-card__head">
                    <div className="rd-step-card__num" aria-hidden="true">1</div>
                    <span className="rd-step-card__label">Schritt 1</span>
                  </div>
                  <p className="rd-step-card__text">
                    Backofen auf 190&nbsp;°C Ober- und Unterhitze vorheizen.
                  </p>
                </div>

                {/* Schritt 2 */}
                <div className="rd-step-card">
                  <div className="rd-step-card__head">
                    <div className="rd-step-card__num" aria-hidden="true">2</div>
                    <span className="rd-step-card__label">Schritt 2</span>
                  </div>
                  <p className="rd-step-card__text">
                    Äpfel waschen, halbieren, entkernen und in kleine Würfel schneiden.
                  </p>
                  <div className="rd-step-ingredients" aria-label="Zutaten für diesen Schritt">
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Apfel</span>
                      <span className="rd-step-ing-row__amount">1 Stk.</span>
                    </div>
                  </div>
                </div>

                {/* Schritt 3 */}
                <div className="rd-step-card">
                  <div className="rd-step-card__head">
                    <div className="rd-step-card__num" aria-hidden="true">3</div>
                    <span className="rd-step-card__label">Schritt 3</span>
                  </div>
                  <p className="rd-step-card__text">
                    Einen Teil der Butter mit etwas Zucker ca.&nbsp;3 Minuten schaumig schlagen.
                    Nacheinander die Eier unterrühren und den Joghurt hinzugeben.
                  </p>
                  <div className="rd-step-ingredients" aria-label="Zutaten für diesen Schritt">
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Butter</span>
                      <span className="rd-step-ing-row__amount">125 g</span>
                    </div>
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Zucker</span>
                      <span className="rd-step-ing-row__amount">150 g</span>
                    </div>
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Eier</span>
                      <span className="rd-step-ing-row__amount">3 Stk.</span>
                    </div>
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Joghurt</span>
                      <span className="rd-step-ing-row__amount">100 g</span>
                    </div>
                  </div>
                </div>

                {/* Schritt 4 */}
                <div className="rd-step-card">
                  <div className="rd-step-card__head">
                    <div className="rd-step-card__num" aria-hidden="true">4</div>
                    <span className="rd-step-card__label">Schritt 4</span>
                  </div>
                  <p className="rd-step-card__text">
                    Ein Teil des Mehls, Backpulver, eine Prise Salz und einen Teil des Zimts unterrühren.
                    Anschließend die Apfelstücke unterrühren.
                  </p>
                  <div className="rd-step-ingredients" aria-label="Zutaten für diesen Schritt">
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Mehl</span>
                      <span className="rd-step-ing-row__amount">180 g</span>
                    </div>
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Backpulver</span>
                      <span className="rd-step-ing-row__amount">2 TL</span>
                    </div>
                    <div className="rd-step-ing-row">
                      <span className="rd-step-ing-row__name">Zimt</span>
                      <span className="rd-step-ing-row__amount">1 TL</span>
                    </div>
                  </div>
                </div>

                {/* Schritt 5 */}
                <div className="rd-step-card">
                  <div className="rd-step-card__head">
                    <div className="rd-step-card__num" aria-hidden="true">5</div>
                    <span className="rd-step-card__label">Schritt 5</span>
                  </div>
                  <p className="rd-step-card__text">
                    Muffinform mit Papierförmchen auslegen und den Teig gleichmäßig einfüllen.
                    Im vorgeheizten Ofen 20–25 Minuten backen, bis die Muffins goldbraun sind.
                  </p>
                </div>

              </div>
            </div>

          </div>{/* /rd-stack */}
        </main>

        {/* ── BOTTOM NAV — Collection active (reached via Collection) ── */}
        <nav className="rd-bottomnav" aria-label="Hauptnavigation">

          <a href="#home" className="rd-nav-item" aria-label="Home">
            <span className="rd-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <span className="rd-nav-item__label">Home</span>
          </a>

          <a href="#collection" className="rd-nav-item rd-nav-item--active" aria-current="page" aria-label="Collection">
            <span className="rd-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
                  style={{ fill: 'var(--brand)', stroke: 'var(--brand)' }}
                />
                <path
                  d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
                  style={{ fill: 'var(--brand)', stroke: 'var(--brand)' }}
                />
              </svg>
            </span>
            <span className="rd-nav-item__label">Collection</span>
          </a>

          <a href="#profil" className="rd-nav-item" aria-label="Profil">
            <span className="rd-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <span className="rd-nav-item__label">Profil</span>
          </a>

        </nav>

      </div>
    </>
  )
}

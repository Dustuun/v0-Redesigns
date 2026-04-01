export default function ProfileScreen() {
  return (
    <>
      <style>{`
        /* ─────────────────────────────────────────────
           DESIGN TOKENS — verbatim from Home & Collection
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
        .prof-app {
          position: relative;
          max-width: 430px;
          min-height: 100dvh;
          margin: 0 auto;
          background: var(--bg);
          display: flex;
          flex-direction: column;
        }

        /* ── TOP BAR — identical to Home & Collection ── */
        .prof-topbar {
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
        .prof-topbar__logo {
          width: 36px;
          height: 36px;
          border-radius: var(--r-sm);
          flex-shrink: 0;
          object-fit: cover;
        }
        .prof-topbar__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }

        /* ── SCROLL AREA — same pattern as col-scroll ── */
        .prof-scroll {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding-bottom: 96px;
        }

        /* ── CONTENT STACK ── */
        .prof-stack {
          padding: 24px var(--page-h) 12px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* ── PAGE HEADING ── */
        .prof-page-heading {
          font-family: 'Lora', Georgia, serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          margin: 0 0 4px;
        }

        /* ── CARD SHELL — same as col-card ── */
        .prof-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }

        /* ── INNER DIVIDER ── */
        .prof-divider {
          height: 1px;
          background: var(--border);
          margin: 0;
        }

        /* ── INNER SECTION BLOCK ── */
        .prof-inner {
          padding: 18px 20px;
        }
        .prof-inner + .prof-divider { margin: 0; }

        /* ── SECTION LABEL — small uppercase like Collection filter pill text ── */
        .prof-label {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin: 0 0 14px;
        }

        /* ── ACCOUNT ROW ── */
        .prof-account {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .prof-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--brand-light);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .prof-avatar svg {
          width: 22px;
          height: 22px;
          stroke: var(--brand);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .prof-account__info { flex: 1; min-width: 0; }
        .prof-account__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          margin: 0 0 3px;
        }
        .prof-account__sub {
          font-size: 12px;
          color: var(--text-tertiary);
          margin: 0 0 5px;
          line-height: 1.4;
        }
        .prof-account__email {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          word-break: break-all;
          line-height: 1.4;
        }
        .prof-account__email strong {
          font-weight: 400;
          color: var(--text-tertiary);
        }

        /* ── TOGGLE ROW ── */
        .prof-toggle-row {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }
        .prof-toggle-row__text { flex: 1; min-width: 0; }
        .prof-toggle-row__label {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.4;
          margin-bottom: 3px;
        }
        .prof-toggle-row__hint {
          font-size: 12px;
          color: var(--text-tertiary);
          line-height: 1.5;
        }

        /* Toggle — same physical dimensions used in all iOS-style apps */
        .prof-toggle {
          position: relative;
          display: inline-block;
          width: 46px;
          height: 26px;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .prof-toggle input {
          opacity: 0;
          width: 0;
          height: 0;
          position: absolute;
        }
        .prof-toggle__track {
          position: absolute;
          cursor: pointer;
          inset: 0;
          background: var(--border-strong);
          border-radius: var(--r-full);
          transition: background 0.2s;
        }
        .prof-toggle input:checked + .prof-toggle__track {
          background: var(--brand);
        }
        .prof-toggle__track::after {
          content: '';
          position: absolute;
          left: 3px;
          top: 3px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 1px 3px rgba(0,0,0,.18);
          transition: transform 0.2s;
        }
        .prof-toggle input:checked + .prof-toggle__track::after {
          transform: translateX(20px);
        }

        /* ── MIGRATION DESCRIPTION ── */
        .prof-desc {
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.55;
          margin: 0 0 16px;
        }

        /* ── ACTION BUTTONS — same height/radius language as col-card__plan ── */
        .prof-actions {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        /* Neutral secondary — matches surface-2 feel of col-card chips */
        .prof-btn {
          width: 100%;
          height: 46px;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          background: var(--surface-2);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: background 0.15s, border-color 0.15s;
          -webkit-tap-highlight-color: transparent;
          letter-spacing: -0.01em;
        }
        .prof-btn:active {
          background: var(--border);
          border-color: var(--border-strong);
        }
        .prof-btn svg {
          width: 15px;
          height: 15px;
          stroke: var(--text-secondary);
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* Primary — same brand fill as col-card__plan active / Home plan-btn */
        .prof-btn--primary {
          background: var(--brand);
          border-color: var(--brand);
          color: #fff;
          font-weight: 600;
        }
        .prof-btn--primary:active {
          background: var(--brand-dark);
          border-color: var(--brand-dark);
        }
        .prof-btn--primary svg {
          stroke: rgba(255,255,255,0.85);
        }

        /* Destructive — isolated card, red tint bg, red text */
        .prof-btn--destructive {
          background: var(--red-light);
          border-color: transparent;
          color: var(--red);
          font-weight: 600;
        }
        .prof-btn--destructive:active {
          background: #f5dbd8;
        }
        .prof-btn--destructive svg {
          stroke: var(--red);
        }

        /* Version note */
        .prof-version {
          text-align: center;
          font-size: 11px;
          color: var(--text-tertiary);
          padding: 4px 0 0;
          letter-spacing: 0.02em;
        }

        /* ── BOTTOM NAV — verbatim from Home & Collection ── */
        .prof-bottomnav {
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
        .prof-nav-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          text-decoration: none;
          color: var(--text-tertiary);
        }
        .prof-nav-item--active {
          color: var(--brand);
        }
        .prof-nav-item__icon {
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .prof-nav-item__icon svg {
          width: 22px;
          height: 22px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.75;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .prof-nav-item__label {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 500;
        }
      `}</style>

      <div className="prof-app">

        {/* ── TOP BAR ── */}
        <header className="prof-topbar">
          <img
            className="prof-topbar__logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-512x512-WrI3tdHNsk4tBobzNWMVE4c6ybyFun.png"
            alt="Meine Kochsammlung Logo"
          />
          <span className="prof-topbar__title">Meine Kochsammlung</span>
        </header>

        {/* ── SCROLLABLE CONTENT ── */}
        <main className="prof-scroll">
          <div className="prof-stack">

            {/* ── CARD 1: Konto + Timer ── */}
            <div className="prof-card">

              {/* Account row */}
              <div className="prof-inner">
                <div className="prof-account">
                  <div className="prof-avatar" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="prof-account__info">
                    <h1 className="prof-account__title">Profil</h1>
                    <p className="prof-account__sub">Kontoeinstellungen für diese App.</p>
                    <p className="prof-account__email">
                      <strong>Eingeloggt als:&nbsp;</strong>hd300321@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="prof-divider" role="separator" />

              {/* Timer section */}
              <div className="prof-inner">
                <p className="prof-label">Timer</p>
                <div className="prof-toggle-row">
                  <div className="prof-toggle-row__text">
                    <div className="prof-toggle-row__label">Timer-Benachrichtigungen</div>
                    <div className="prof-toggle-row__hint">
                      Timer zeigen nur eine visuelle Meldung, ohne Ton/Vibration.
                    </div>
                  </div>
                  <label
                    className="prof-toggle"
                    aria-label="Timer-Benachrichtigungen aktivieren"
                  >
                    <input type="checkbox" />
                    <span className="prof-toggle__track" />
                  </label>
                </div>
              </div>

            </div>

            {/* ── CARD 2: Datenmigration ── */}
            <div className="prof-card">
              <div className="prof-inner">
                <p className="prof-label">Temporäre Datenmigration</p>
                <p className="prof-desc">
                  Empfohlene Reihenfolge: erst Backup erstellen, dann Migration prüfen, danach bewusst migrieren.
                </p>

                <div className="prof-actions">

                  {/* Step 1 — neutral */}
                  <button className="prof-btn" type="button">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Backup meiner Rezepte erstellen
                  </button>

                  {/* Step 2 — neutral */}
                  <button className="prof-btn" type="button">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    Migration prüfen
                  </button>

                  {/* Step 3 — brand primary */}
                  <button className="prof-btn prof-btn--primary" type="button">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                    Rezepte migrieren
                  </button>

                </div>
              </div>
            </div>

            {/* ── CARD 3: Abmelden — isolated destructive ── */}
            <div className="prof-card">
              <div className="prof-inner">
                <button className="prof-btn prof-btn--destructive" type="button">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  Abmelden
                </button>
              </div>
            </div>

            <p className="prof-version" role="contentinfo">Meine Kochsammlung</p>

          </div>
        </main>

        {/* ── BOTTOM NAV — Profil active ── */}
        <nav className="prof-bottomnav" aria-label="Hauptnavigation">

          <a href="#home" className="prof-nav-item" aria-label="Home">
            <span className="prof-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <span className="prof-nav-item__label">Home</span>
          </a>

          <a href="#collection" className="prof-nav-item" aria-label="Collection">
            <span className="prof-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </span>
            <span className="prof-nav-item__label">Collection</span>
          </a>

          <a href="#profil" className="prof-nav-item prof-nav-item--active" aria-current="page" aria-label="Profil">
            <span className="prof-nav-item__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                  style={{ fill: 'var(--brand)', stroke: 'var(--brand)' }}
                />
                <circle
                  cx="12" cy="7" r="4"
                  style={{ fill: 'var(--brand)', stroke: 'var(--brand)' }}
                />
              </svg>
            </span>
            <span className="prof-nav-item__label">Profil</span>
          </a>

        </nav>

      </div>
    </>
  )
}

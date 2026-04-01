"use client"

import { useState } from "react"

/*
  Login Screen inherits the approved design system verbatim:
  same --brand green (#4a7c6f), Inter + Lora fonts, --bg warm off-white (#f5f4f1),
  white surface cards with 1px --border, --r-xl radius, --shadow-sm elevation,
  and the identical field-row, button, and toggle vocabulary used across all
  approved screens. No new colors, typefaces, radii, or spacing rhythms are added.
*/

export default function LoginScreen() {
  const [email,      setEmail]      = useState("")
  const [password,   setPassword]   = useState("")
  const [showPass,   setShowPass]   = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // auth logic unchanged
  }

  return (
    <>
      <style>{`
        /* ─────────────────────────────────────────────────────
           DESIGN TOKENS — verbatim from all approved screens
        ───────────────────────────────────────────────────── */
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
          --r-sm:   8px;
          --r-md:   12px;
          --r-lg:   16px;
          --r-xl:   20px;
          --r-full: 9999px;
          --shadow-sm: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
          --shadow-md: 0 4px 12px rgba(0,0,0,.08), 0 2px 4px rgba(0,0,0,.04);
          --page-h: 24px;
        }
        *, *::before, *::after { box-sizing: border-box; }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:wght@500;600&display=swap');

        /* ── APP SHELL ── */
        .lg-app {
          position: relative;
          max-width: 430px;
          min-height: 100dvh;
          margin: 0 auto;
          background: var(--bg);
          display: flex;
          flex-direction: column;
          align-items: stretch;
          font-family: 'Inter', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
          color: var(--text-primary);
        }

        /* ── BRAND HEADER AREA ── */
        .lg-brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 52px var(--page-h) 32px;
          gap: 14px;
        }
        .lg-brand__logo {
          width: 64px;
          height: 64px;
          border-radius: 18px;
          object-fit: cover;
          box-shadow: var(--shadow-md);
        }
        .lg-brand__name {
          font-family: 'Lora', Georgia, serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          text-align: center;
          line-height: 1.2;
          margin: 0;
        }
        .lg-brand__tagline {
          font-size: 14px;
          color: var(--text-tertiary);
          text-align: center;
          margin: 0;
          line-height: 1.5;
        }

        /* ── FORM CARD ── */
        .lg-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
          margin: 0 var(--page-h);
        }

        /* ── HEADING inside card ── */
        .lg-card__heading {
          padding: 22px 20px 18px;
          border-bottom: 1px solid var(--border);
        }
        .lg-card__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 20px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          margin: 0;
        }
        .lg-card__subtitle {
          font-size: 13px;
          color: var(--text-tertiary);
          margin: 4px 0 0;
        }

        /* ── FIELD ROW — identical pattern to Recipe Editor ── */
        .lg-field-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 20px;
          min-height: 54px;
          border-bottom: 1px solid var(--border);
        }
        .lg-field-row:last-child { border-bottom: none; }
        .lg-field-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          flex-shrink: 0;
          width: 80px;
        }
        .lg-field-input {
          flex: 1;
          min-width: 0;
          height: 38px;
          border: none;
          background: transparent;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: var(--text-primary);
          outline: none;
          padding: 0;
        }
        .lg-field-input::placeholder { color: var(--text-tertiary); }
        .lg-field-icon-btn {
          width: 32px; height: 32px;
          border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: var(--text-tertiary);
          flex-shrink: 0;
          border-radius: var(--r-sm);
          -webkit-tap-highlight-color: transparent;
          transition: color 0.12s;
        }
        .lg-field-icon-btn:hover { color: var(--text-secondary); }
        .lg-field-icon-btn svg {
          width: 16px; height: 16px;
          stroke: currentColor; fill: none;
          stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round;
        }

        /* ── REMEMBER ROW ── */
        .lg-remember {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px 0;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .lg-remember__check {
          width: 20px; height: 20px;
          border: 1.5px solid var(--border-strong);
          border-radius: var(--r-sm);
          background: var(--surface);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: border-color 0.15s, background 0.15s;
        }
        .lg-remember__check--on {
          background: var(--brand);
          border-color: var(--brand);
        }
        .lg-remember__check svg {
          width: 12px; height: 12px;
          stroke: #fff; fill: none;
          stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
        }
        .lg-remember__label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          user-select: none;
        }

        /* ── LOGIN BUTTON ── */
        .lg-submit {
          margin: 16px var(--page-h) 0;
          width: calc(100% - (var(--page-h) * 2));
          height: 52px;
          border-radius: var(--r-lg);
          border: none;
          background: var(--brand);
          color: #fff;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.15s;
        }
        .lg-submit:active { background: var(--brand-dark); }
        .lg-submit svg {
          width: 16px; height: 16px;
          stroke: #fff; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }

        /* ── HELPER NOTE ── */
        .lg-note {
          padding: 20px var(--page-h) 0;
          text-align: center;
          font-size: 12px;
          color: var(--text-tertiary);
          line-height: 1.6;
        }
        .lg-note a {
          color: var(--brand);
          text-decoration: none;
          font-weight: 500;
        }
      `}</style>

      <div className="lg-app">

        {/* ── BRAND HEADER ── */}
        <div className="lg-brand">
          <img
            className="lg-brand__logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-512x512-WrI3tdHNsk4tBobzNWMVE4c6ybyFun.png"
            alt="Meine Kochsammlung Logo"
          />
          <h1 className="lg-brand__name">Meine Kochsammlung</h1>
          <p className="lg-brand__tagline">Deine persönliche Rezeptsammlung</p>
        </div>

        {/* ── FORM ── */}
        <form onSubmit={handleSubmit} noValidate>

          <div className="lg-card">

            <div className="lg-card__heading">
              <p className="lg-card__title">Anmelden</p>
              <p className="lg-card__subtitle">Melde dich mit deinen Zugangsdaten an.</p>
            </div>

            {/* E-Mail */}
            <div className="lg-field-row">
              <label className="lg-field-label" htmlFor="lg-email">E-Mail</label>
              <input
                id="lg-email"
                className="lg-field-input"
                type="email"
                autoComplete="email"
                placeholder="name@beispiel.de"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Passwort */}
            <div className="lg-field-row">
              <label className="lg-field-label" htmlFor="lg-password">Passwort</label>
              <input
                id="lg-password"
                className="lg-field-input"
                type={showPass ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="lg-field-icon-btn"
                onClick={() => setShowPass(v => !v)}
                aria-label={showPass ? "Passwort verbergen" : "Passwort anzeigen"}
              >
                {showPass ? (
                  /* eye-off */
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  /* eye */
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Angemeldet bleiben */}
          <label
            className="lg-remember"
            onClick={() => setRememberMe(v => !v)}
          >
            <div className={`lg-remember__check${rememberMe ? " lg-remember__check--on" : ""}`} role="checkbox" aria-checked={rememberMe}>
              {rememberMe && (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            <span className="lg-remember__label">Angemeldet bleiben</span>
          </label>

          {/* Login button */}
          <button type="submit" className="lg-submit">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
            Login
          </button>
        </form>

        {/* Helper note */}
        <p className="lg-note">
          Probleme beim Anmelden?{" "}
          <a href="#">Passwort zurücksetzen</a>
        </p>

      </div>
    </>
  )
}

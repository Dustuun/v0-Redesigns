"use client"

import { useState, useEffect, useRef } from "react"

/*
  Cook Mode inherits the approved design system verbatim:
  same --brand green (#4a7c6f), Inter + Lora fonts, --bg warm off-white (#f5f4f1),
  white surface cards with 1px --border, --r-xl radius, --shadow-sm elevation,
  and the identical top-bar, chip, button, and card vocabulary used across
  Home, Collection, Profile, Recipe Detail, and Recipe Editor.
  No new colors, typefaces, radii, or spacing rhythms are introduced.
*/

/* ─── Data types ──────────────────────────────────────────── */
type StepIng  = { name: string; amount: string; unit: string }
type StepTimer = { label: string; totalSeconds: number }
type Step     = { id: number; text: string; timer: StepTimer | null; ingredients: StepIng[] }

/* ─── Seed data ───────────────────────────────────────────── */
const STEPS: Step[] = [
  {
    id: 1,
    text: "Backofen auf 190 °C Ober- und Unterhitze vorheizen.",
    timer: { label: "Vorheizen", totalSeconds: 600 },
    ingredients: [],
  },
  {
    id: 2,
    text: "Äpfel waschen, halbieren, entkernen und in kleine Würfel schneiden.",
    timer: null,
    ingredients: [{ name: "Apfel", amount: "1", unit: "Stk." }],
  },
  {
    id: 3,
    text: "Butter mit Zucker ca. 3 Minuten schaumig schlagen. Nacheinander die Eier unterrühren und den Joghurt hinzugeben.",
    timer: { label: "Schaumig schlagen", totalSeconds: 180 },
    ingredients: [
      { name: "Butter",  amount: "225", unit: "g"    },
      { name: "Zucker",  amount: "210", unit: "g"    },
      { name: "Eier",    amount: "3",   unit: "Stk." },
      { name: "Joghurt", amount: "100", unit: "g"    },
    ],
  },
  {
    id: 4,
    text: "Mehl, Backpulver, eine Prise Salz und Zimt unterrühren. Anschließend die Apfelstücke unterheben.",
    timer: null,
    ingredients: [
      { name: "Mehl",       amount: "280", unit: "g"  },
      { name: "Backpulver", amount: "2",   unit: "TL" },
      { name: "Zimt",       amount: "2",   unit: "TL" },
    ],
  },
  {
    id: 5,
    text: "Teig in gefettete Muffinförmchen füllen (ca. ¾ voll) und auf mittlerer Schiene 18–22 Minuten backen, bis ein Holzstäbchen sauber herauskommt.",
    timer: { label: "Backen", totalSeconds: 1200 },
    ingredients: [],
  },
  {
    id: 6,
    text: "Muffins 5 Minuten in der Form abkühlen lassen, dann auf einem Gitter vollständig auskühlen lassen.",
    timer: { label: "Abkühlen (kurz)", totalSeconds: 300 },
    ingredients: [],
  },
]

/* ─── Running timer type ─────────────────────────────────── */
type RunningTimer = {
  stepId: number
  label: string
  remaining: number   // seconds
  running: boolean
}

/* ─── Helpers ────────────────────────────────────────────── */
function fmtTime(s: number) {
  const m = Math.floor(Math.abs(s) / 60)
  const sec = Math.abs(s) % 60
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
}

/* ═══════════════════════════════════════════════════════════
   COOK MODE SCREEN
═══════════════════════════════════════════════════════════ */
export default function CookModeScreen() {
  const [stepIdx,   setStepIdx]   = useState(0)
  const [portions,  setPortions]  = useState(12)
  const [mainView,  setMainView]  = useState<"zutaten" | "timer">("zutaten")
  const [openTimerPanel, setOpenTimerPanel] = useState<number | null>(null) // stepId
  const [runningTimers, setRunningTimers] = useState<RunningTimer[]>([])

  const step  = STEPS[stepIdx]
  const total = STEPS.length

  /* ── Interval tick for running timers ── */
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => {
    tickRef.current = setInterval(() => {
      setRunningTimers(prev =>
        prev.map(t => t.running && t.remaining > 0
          ? { ...t, remaining: t.remaining - 1 }
          : t
        )
      )
    }, 1000)
    return () => { if (tickRef.current) clearInterval(tickRef.current) }
  }, [])

  /* ── Timer panel helpers ── */
  const openedTimer: RunningTimer | undefined =
    openTimerPanel != null
      ? runningTimers.find(t => t.stepId === openTimerPanel)
      : undefined

  const startOrAdd = (s: Step) => {
    if (!s.timer) return
    setRunningTimers(prev => {
      if (prev.find(t => t.stepId === s.id)) return prev
      return [...prev, {
        stepId: s.id,
        label: s.timer!.label,
        remaining: s.timer!.totalSeconds,
        running: false,
      }]
    })
    setOpenTimerPanel(s.id)
  }

  const timerAction = (stepId: number, action: "toggle" | "reset" | "adj", adj = 0) => {
    setRunningTimers(prev => prev.map(t => {
      if (t.stepId !== stepId) return t
      if (action === "toggle") return { ...t, running: !t.running }
      if (action === "reset") {
        const orig = STEPS.find(s => s.id === stepId)?.timer?.totalSeconds ?? 0
        return { ...t, remaining: orig, running: false }
      }
      if (action === "adj") return { ...t, remaining: Math.max(0, t.remaining + adj) }
      return t
    }))
  }

  const removeRunningTimer = (stepId: number) => {
    setRunningTimers(prev => prev.filter(t => t.stepId !== stepId))
    if (openTimerPanel === stepId) setOpenTimerPanel(null)
  }

  /* ── Nav ── */
  const goBack = () => setStepIdx(i => Math.max(0, i - 1))
  const goNext = () => setStepIdx(i => Math.min(total - 1, i + 1))

  const stepTimerRunning = runningTimers.find(t => t.stepId === step.id)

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
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:wght@500;600&display=swap');

        /* ── APP SHELL ── */
        .cm-app {
          position: relative;
          max-width: 430px;
          min-height: 100dvh;
          margin: 0 auto;
          background: var(--bg);
          display: flex;
          flex-direction: column;
          font-family: 'Inter', system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        /* ── TOP BAR ── */
        .cm-topbar {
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
        .cm-topbar__back {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          font-weight: 500;
          color: var(--brand);
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          flex-shrink: 0;
          -webkit-tap-highlight-color: transparent;
        }
        .cm-topbar__back svg {
          width: 16px; height: 16px;
          stroke: var(--brand); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .cm-topbar__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 16px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .cm-topbar__variant {
          font-size: 12px;
          font-weight: 500;
          color: var(--text-secondary);
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: var(--r-full);
          padding: 3px 10px;
          flex-shrink: 0;
          white-space: nowrap;
        }

        /* ── SCROLL AREA ── */
        .cm-scroll {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding-bottom: 100px;
        }

        /* ── CONTROLS BAR (portions + toggle) ── */
        .cm-controls {
          padding: 14px var(--page-h);
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .cm-portion-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          flex-shrink: 0;
        }
        .cm-portion-ctrl {
          display: flex;
          align-items: center;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          overflow: hidden;
          height: 38px;
        }
        .cm-portion-btn {
          width: 38px; height: 38px;
          border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 18px; font-weight: 400;
          color: var(--text-secondary);
          transition: background 0.12s;
          -webkit-tap-highlight-color: transparent;
          flex-shrink: 0;
        }
        .cm-portion-btn:active { background: var(--border); }
        .cm-portion-div { width: 1px; height: 18px; background: var(--border); flex-shrink: 0; }
        .cm-portion-val {
          min-width: 36px; text-align: center;
          font-size: 14px; font-weight: 600;
          color: var(--text-primary);
          flex-shrink: 0;
        }

        /* Mode toggle pill */
        .cm-mode-toggle {
          display: flex;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--r-full);
          overflow: hidden;
          height: 38px;
          margin-left: auto;
          flex-shrink: 0;
        }
        .cm-mode-btn {
          height: 38px;
          padding: 0 14px;
          border: none; background: transparent;
          font-size: 13px; font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          white-space: nowrap;
          display: flex; align-items: center; gap: 5px;
          transition: background 0.15s, color 0.15s;
          -webkit-tap-highlight-color: transparent;
          border-radius: var(--r-full);
        }
        .cm-mode-btn--active {
          background: var(--brand);
          color: #fff;
        }
        .cm-mode-btn svg {
          width: 13px; height: 13px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }

        /* ── PROGRESS SECTION ── */
        .cm-progress {
          padding: 16px var(--page-h) 0;
        }
        .cm-progress__row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .cm-progress__label {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }
        .cm-progress__count {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .cm-progress__bar-track {
          height: 4px;
          background: var(--border);
          border-radius: var(--r-full);
          overflow: hidden;
        }
        .cm-progress__bar-fill {
          height: 100%;
          background: var(--brand);
          border-radius: var(--r-full);
          transition: width 0.35s ease;
        }

        /* ── STEP CARD ── */
        .cm-stack {
          padding: 16px var(--page-h) 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cm-step-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }
        .cm-step-card__head {
          padding: 16px 18px 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .cm-step-card__num {
          width: 28px; height: 28px;
          border-radius: 50%;
          background: var(--brand);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700;
          color: #fff;
          flex-shrink: 0;
        }
        .cm-step-card__lbl {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.07em;
          flex: 1;
        }
        /* Timer chip inside step head */
        .cm-timer-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          height: 26px;
          padding: 0 10px;
          border-radius: var(--r-full);
          border: 1px solid var(--border);
          background: var(--surface-2);
          font-size: 12px; font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: border-color 0.15s, background 0.15s;
          flex-shrink: 0;
          white-space: nowrap;
        }
        .cm-timer-chip--running {
          border-color: var(--brand);
          background: var(--brand-light);
          color: var(--brand-dark);
        }
        .cm-timer-chip svg {
          width: 11px; height: 11px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .cm-step-card__text {
          padding: 12px 18px 16px;
          font-size: 15px;
          line-height: 1.65;
          color: var(--text-primary);
          margin: 0;
        }

        /* ── STEP INGREDIENTS (inside step card) ── */
        .cm-step-ings {
          margin: 0 18px 16px;
          background: var(--surface-2);
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          overflow: hidden;
        }
        .cm-step-ings__head {
          padding: 9px 14px 8px;
          font-size: 11px;
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.07em;
          border-bottom: 1px solid var(--border);
        }
        .cm-step-ing-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 14px;
          gap: 12px;
        }
        .cm-step-ing-row + .cm-step-ing-row { border-top: 1px solid var(--border); }
        .cm-step-ing-row__name {
          font-size: 13px;
          color: var(--text-secondary);
          flex: 1;
        }
        .cm-step-ing-row__amount {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ── FULL INGREDIENT LIST VIEW ── */
        .cm-ing-list {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }
        .cm-ing-list__head {
          padding: 14px 18px;
          font-family: 'Lora', Georgia, serif;
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          border-bottom: 1px solid var(--border);
        }
        .cm-ing-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          gap: 14px;
        }
        .cm-ing-row + .cm-ing-row { border-top: 1px solid var(--border); }
        .cm-ing-row__name { font-size: 14px; color: var(--text-primary); flex: 1; }
        .cm-ing-row__amount { font-size: 14px; font-weight: 600; color: var(--text-primary); white-space: nowrap; }

        /* ── RUNNING TIMERS SECTION ── */
        .cm-running {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }
        .cm-running__head {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 18px;
          border-bottom: 1px solid var(--border);
        }
        .cm-running__head-label {
          font-family: 'Lora', Georgia, serif;
          font-size: 15px;
          font-weight: 600;
          color: var(--text-primary);
          flex: 1;
        }
        .cm-running__badge {
          height: 20px;
          min-width: 20px;
          border-radius: var(--r-full);
          background: var(--brand);
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          padding: 0 6px;
        }
        .cm-running-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
        }
        .cm-running-row + .cm-running-row { border-top: 1px solid var(--border); }
        .cm-running-row__info { flex: 1; min-width: 0; }
        .cm-running-row__label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 2px;
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }
        .cm-running-row__step {
          font-size: 11px;
          color: var(--text-tertiary);
        }
        .cm-running-row__time {
          font-family: 'Lora', Georgia, serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .cm-running-row__time--done { color: var(--brand); }
        .cm-running-row__actions {
          display: flex;
          gap: 6px;
          flex-shrink: 0;
        }
        .cm-running-row__btn {
          width: 32px; height: 32px;
          border-radius: var(--r-sm);
          border: 1px solid var(--border);
          background: var(--surface-2);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s;
        }
        .cm-running-row__btn:active { background: var(--border); }
        .cm-running-row__btn svg {
          width: 14px; height: 14px;
          stroke: var(--text-secondary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .cm-running-row__btn--open {
          border-color: var(--brand);
          background: var(--brand-light);
        }
        .cm-running-row__btn--open svg { stroke: var(--brand); }

        /* ── BOTTOM ACTION BAR ── */
        .cm-bottombar {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          max-width: 430px;
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 12px var(--page-h) max(16px, env(safe-area-inset-bottom));
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 200;
        }
        .cm-nav-btn {
          height: 48px;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          background: var(--surface);
          font-size: 14px;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: background 0.15s, color 0.15s, border-color 0.15s;
          -webkit-tap-highlight-color: transparent;
          white-space: nowrap;
        }
        .cm-nav-btn--back { width: 48px; flex-shrink: 0; }
        .cm-nav-btn--back:active { background: var(--surface-2); }
        .cm-nav-btn--back svg {
          width: 18px; height: 18px;
          stroke: var(--text-secondary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .cm-nav-btn--next {
          flex: 1;
          background: var(--brand);
          border-color: var(--brand);
          color: #fff;
        }
        .cm-nav-btn--next:active { background: var(--brand-dark); border-color: var(--brand-dark); }
        .cm-nav-btn--next svg {
          width: 16px; height: 16px;
          stroke: #fff; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .cm-nav-btn--done {
          flex: 1;
          background: var(--brand);
          border-color: var(--brand);
          color: #fff;
        }
        .cm-nav-btn--done:active { background: var(--brand-dark); border-color: var(--brand-dark); }

        /* ── TIMER PANEL OVERLAY ── */
        .cm-overlay-bg {
          position: fixed;
          inset: 0;
          background: rgba(28,28,26,.45);
          z-index: 300;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .cm-timer-panel {
          background: var(--surface);
          border-radius: var(--r-xl) var(--r-xl) 0 0;
          width: 100%;
          max-width: 430px;
          padding: 24px var(--page-h) max(28px, env(safe-area-inset-bottom));
          display: flex;
          flex-direction: column;
          gap: 20px;
          box-shadow: var(--shadow-md);
        }
        .cm-timer-panel__toprow {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .cm-timer-panel__name {
          font-family: 'Lora', Georgia, serif;
          font-size: 18px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
        }
        .cm-timer-panel__close {
          width: 36px; height: 36px;
          border-radius: var(--r-full);
          border: 1px solid var(--border);
          background: var(--surface-2);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s;
        }
        .cm-timer-panel__close:active { background: var(--border); }
        .cm-timer-panel__close svg {
          width: 16px; height: 16px;
          stroke: var(--text-secondary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .cm-timer-display {
          text-align: center;
          font-family: 'Lora', Georgia, serif;
          font-size: 64px;
          font-weight: 600;
          letter-spacing: -0.04em;
          color: var(--text-primary);
          line-height: 1;
        }
        .cm-timer-display--done { color: var(--brand); }
        .cm-timer-adj-row {
          display: flex;
          gap: 8px;
          justify-content: center;
        }
        .cm-adj-btn {
          height: 38px;
          padding: 0 14px;
          border-radius: var(--r-full);
          border: 1px solid var(--border);
          background: var(--surface-2);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s;
          white-space: nowrap;
        }
        .cm-adj-btn:active { background: var(--border); }
        .cm-timer-main-row {
          display: flex;
          gap: 10px;
        }
        .cm-timer-start {
          flex: 1;
          height: 52px;
          border-radius: var(--r-lg);
          border: none;
          background: var(--brand);
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.15s;
        }
        .cm-timer-start:active { background: var(--brand-dark); }
        .cm-timer-start svg {
          width: 18px; height: 18px;
          stroke: #fff; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .cm-timer-reset {
          width: 52px; height: 52px;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          background: var(--surface-2);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s;
        }
        .cm-timer-reset:active { background: var(--border); }
        .cm-timer-reset svg {
          width: 18px; height: 18px;
          stroke: var(--text-secondary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
      `}</style>

      <div className="cm-app">

        {/* ── TOP BAR ── */}
        <header className="cm-topbar">
          <button className="cm-topbar__back" aria-label="Zurück">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Zurück
          </button>
          <span className="cm-topbar__title">Apfel Zimt-Muffins</span>
          <span className="cm-topbar__variant">Normal</span>
        </header>

        {/* ── SCROLLABLE ── */}
        <main className="cm-scroll">

          {/* ── CONTROLS BAR ── */}
          <div className="cm-controls">
            <span className="cm-portion-label">Portionen</span>
            <div className="cm-portion-ctrl">
              <button
                className="cm-portion-btn"
                aria-label="Portion verringern"
                onClick={() => setPortions(p => Math.max(1, p - 1))}
              >−</button>
              <div className="cm-portion-div" />
              <span className="cm-portion-val">{portions}</span>
              <div className="cm-portion-div" />
              <button
                className="cm-portion-btn"
                aria-label="Portion erhöhen"
                onClick={() => setPortions(p => p + 1)}
              >+</button>
            </div>

            {/* Mode toggle */}
            <div className="cm-mode-toggle" role="group" aria-label="Ansicht wechseln">
              <button
                className={`cm-mode-btn${mainView === "zutaten" ? " cm-mode-btn--active" : ""}`}
                onClick={() => setMainView("zutaten")}
                aria-pressed={mainView === "zutaten"}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
                Zutaten
              </button>
              <button
                className={`cm-mode-btn${mainView === "timer" ? " cm-mode-btn--active" : ""}`}
                onClick={() => setMainView("timer")}
                aria-pressed={mainView === "timer"}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Timer
              </button>
            </div>
          </div>

          {/* ── PROGRESS ── */}
          <div className="cm-progress">
            <div className="cm-progress__row">
              <span className="cm-progress__label">Schritt</span>
              <span className="cm-progress__count">Schritt {stepIdx + 1} von {total}</span>
            </div>
            <div className="cm-progress__bar-track">
              <div
                className="cm-progress__bar-fill"
                style={{ width: `${((stepIdx + 1) / total) * 100}%` }}
                role="progressbar"
                aria-valuenow={stepIdx + 1}
                aria-valuemin={1}
                aria-valuemax={total}
              />
            </div>
          </div>

          <div className="cm-stack">

            {/* ── STEP CARD ── */}
            <div className="cm-step-card">
              <div className="cm-step-card__head">
                <div className="cm-step-card__num" aria-hidden="true">{stepIdx + 1}</div>
                <span className="cm-step-card__lbl">Schritt {stepIdx + 1} von {total}</span>

                {/* Timer chip — shows if step has a timer */}
                {step.timer && (
                  <button
                    className={`cm-timer-chip${stepTimerRunning ? " cm-timer-chip--running" : ""}`}
                    onClick={() => startOrAdd(step)}
                    aria-label={`Timer: ${step.timer.label}`}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {stepTimerRunning
                      ? fmtTime(stepTimerRunning.remaining)
                      : `${Math.floor(step.timer.totalSeconds / 60)} min`
                    }
                  </button>
                )}
              </div>

              <p className="cm-step-card__text">{step.text}</p>

              {/* Per-step ingredients */}
              {mainView === "zutaten" && step.ingredients.length > 0 && (
                <div className="cm-step-ings">
                  <div className="cm-step-ings__head">Für diesen Schritt</div>
                  {step.ingredients.map((ing, i) => (
                    <div className="cm-step-ing-row" key={i}>
                      <span className="cm-step-ing-row__name">{ing.name}</span>
                      <span className="cm-step-ing-row__amount">{ing.amount} {ing.unit}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── FULL INGREDIENT LIST (Zutaten view) ── */}
            {mainView === "zutaten" && (
              <div className="cm-ing-list">
                <div className="cm-ing-list__head">Alle Zutaten</div>
                {[
                  { name: "Apfel",      amount: "1",   unit: "Stk." },
                  { name: "Zimt",       amount: "2",   unit: "TL"   },
                  { name: "Butter",     amount: "225", unit: "g"    },
                  { name: "Zucker",     amount: "210", unit: "g"    },
                  { name: "Eier",       amount: "3",   unit: "Stk." },
                  { name: "Joghurt",    amount: "100", unit: "g"    },
                  { name: "Mehl",       amount: "280", unit: "g"    },
                  { name: "Backpulver", amount: "2",   unit: "TL"   },
                ].map((ing, i) => (
                  <div className="cm-ing-row" key={i}>
                    <span className="cm-ing-row__name">{ing.name}</span>
                    <span className="cm-ing-row__amount">{ing.amount} {ing.unit}</span>
                  </div>
                ))}
              </div>
            )}

            {/* ── RUNNING TIMERS (Timer view or always if active) ── */}
            {(mainView === "timer" || runningTimers.length > 0) && runningTimers.length > 0 && (
              <div className="cm-running">
                <div className="cm-running__head">
                  <span className="cm-running__head-label">Laufende Timer</span>
                  <span className="cm-running__badge">{runningTimers.length}</span>
                </div>
                {runningTimers.map(rt => {
                  const stepNum = STEPS.findIndex(s => s.id === rt.stepId) + 1
                  return (
                    <div className="cm-running-row" key={rt.stepId}>
                      <div className="cm-running-row__info">
                        <div className="cm-running-row__label">{rt.label}</div>
                        <div className="cm-running-row__step">Schritt {stepNum}</div>
                      </div>
                      <span className={`cm-running-row__time${rt.remaining === 0 ? " cm-running-row__time--done" : ""}`}>
                        {fmtTime(rt.remaining)}
                      </span>
                      <div className="cm-running-row__actions">
                        <button
                          className={`cm-running-row__btn${openTimerPanel === rt.stepId ? " cm-running-row__btn--open" : ""}`}
                          onClick={() => setOpenTimerPanel(rt.stepId)}
                          aria-label="Timer öffnen"
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                        </button>
                        <button
                          className="cm-running-row__btn"
                          onClick={() => removeRunningTimer(rt.stepId)}
                          aria-label="Timer entfernen"
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* ── EMPTY TIMER VIEW ── */}
            {mainView === "timer" && runningTimers.length === 0 && (
              <div style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--r-xl)",
                padding: "32px 20px",
                textAlign: "center",
                color: "var(--text-tertiary)",
                fontSize: "14px",
              }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{
                  width: 32, height: 32,
                  stroke: "var(--border-strong)", fill: "none",
                  strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round",
                  marginBottom: 12, display: "block", margin: "0 auto 12px"
                }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Noch keine Timer gestartet.{"\n"}Tippe auf einen Timer-Chip in einem Schritt.
              </div>
            )}

          </div>
        </main>

        {/* ── BOTTOM ACTION BAR ── */}
        <nav className="cm-bottombar" aria-label="Schrittnavigation">
          <button
            className="cm-nav-btn cm-nav-btn--back"
            onClick={goBack}
            disabled={stepIdx === 0}
            aria-label="Vorheriger Schritt"
            style={{ opacity: stepIdx === 0 ? 0.4 : 1 }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {stepIdx < total - 1 ? (
            <button className="cm-nav-btn cm-nav-btn--next" onClick={goNext}>
              Weiter
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          ) : (
            <button className="cm-nav-btn cm-nav-btn--done">
              Fertig
            </button>
          )}
        </nav>

      </div>

      {/* ── TIMER PANEL OVERLAY ── */}
      {openTimerPanel != null && (
        <div
          className="cm-overlay-bg"
          role="dialog"
          aria-modal="true"
          aria-label="Timer"
          onClick={e => { if (e.target === e.currentTarget) setOpenTimerPanel(null) }}
        >
          <div className="cm-timer-panel">
            {(() => {
              const rt = runningTimers.find(t => t.stepId === openTimerPanel)
              const s  = STEPS.find(s => s.id === openTimerPanel)
              if (!rt || !s?.timer) return null
              return (
                <>
                  <div className="cm-timer-panel__toprow">
                    <span className="cm-timer-panel__name">{rt.label}</span>
                    <button
                      className="cm-timer-panel__close"
                      onClick={() => setOpenTimerPanel(null)}
                      aria-label="Schließen"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  <div className={`cm-timer-display${rt.remaining === 0 ? " cm-timer-display--done" : ""}`}>
                    {fmtTime(rt.remaining)}
                  </div>

                  <div className="cm-timer-adj-row">
                    <button className="cm-adj-btn" onClick={() => timerAction(rt.stepId, "adj", -10)}>−10s</button>
                    <button className="cm-adj-btn" onClick={() => timerAction(rt.stepId, "adj", +10)}>+10s</button>
                    <button className="cm-adj-btn" onClick={() => timerAction(rt.stepId, "adj", -60)}>−1 min</button>
                    <button className="cm-adj-btn" onClick={() => timerAction(rt.stepId, "adj", +60)}>+1 min</button>
                  </div>

                  <div className="cm-timer-main-row">
                    <button
                      className="cm-timer-start"
                      onClick={() => timerAction(rt.stepId, "toggle")}
                      aria-label={rt.running ? "Pause" : "Start"}
                    >
                      {rt.running ? (
                        <>
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="6" y="4" width="4" height="16" />
                            <rect x="14" y="4" width="4" height="16" />
                          </svg>
                          Pause
                        </>
                      ) : (
                        <>
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                          Start
                        </>
                      )}
                    </button>
                    <button
                      className="cm-timer-reset"
                      onClick={() => timerAction(rt.stepId, "reset")}
                      aria-label="Zurücksetzen"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <polyline points="1 4 1 10 7 10" />
                        <path d="M3.51 15a9 9 0 1 0 .49-3" />
                      </svg>
                    </button>
                  </div>
                </>
              )
            })()}
          </div>
        </div>
      )}
    </>
  )
}

"use client"

import { useState, useRef } from "react"

/* ─────────────────────────────────────────────────────────────────────────────
   RECIPE EDITOR SCREEN — "Rezept bearbeiten" / "Rezept erstellen"
   Design system: verbatim tokens + class conventions from
   Home · Collection · Profile · Recipe Detail screens.
   Only re-prefixed layout classes are added; no new colors, radii,
   shadows, type sizes, or fonts are introduced.

   Three additions (all integrated into the existing card language):
   1. Image upload with preview — dashed upload zone + cover preview
   2. Ingredient assignment per step — selectable chips from ingredient list
   3. Timer per step — compact minute/second stepper inside step card header
───────────────────────────────────────────────────────────────────────────── */

type Ingredient = { id: number; name: string; amount: string; unit: string }
type Step       = {
  id: number
  text: string
  timerMin: number
  timerSec: number
  assignedIngIds: number[]
}

const INITIAL_INGREDIENTS: Ingredient[] = [
  { id: 1, name: "Apfel",      amount: "1",   unit: "Stk." },
  { id: 2, name: "Zimt",       amount: "2",   unit: "TL"   },
  { id: 3, name: "Butter",     amount: "225", unit: "g"    },
  { id: 4, name: "Zucker",     amount: "210", unit: "g"    },
  { id: 5, name: "Eier",       amount: "3",   unit: "Stk." },
  { id: 6, name: "Joghurt",    amount: "100", unit: "g"    },
  { id: 7, name: "Mehl",       amount: "280", unit: "g"    },
  { id: 8, name: "Backpulver", amount: "2",   unit: "TL"   },
]

const INITIAL_STEPS: Step[] = [
  { id: 1, text: "Backofen auf 190°C Ober- und Unterhitze vorheizen.", timerMin: 10, timerSec: 0, assignedIngIds: [] },
  { id: 2, text: "Äpfel waschen, halbieren, entkernen und in kleine Würfel schneiden.", timerMin: 0, timerSec: 0, assignedIngIds: [1] },
  { id: 3, text: "Einen Teil der Butter mit etwas Zucker ca. 3 Minuten schaumig schlagen. Nacheinander die Eier unterrühren und den Joghurt hinzugeben.", timerMin: 3, timerSec: 0, assignedIngIds: [3, 4, 5, 6] },
  { id: 4, text: "Ein Teil des Mehls, Backpulver, eine Prise Salz und einen Teil des Zimts unterrühren. Anschließend die Apfelstücke unterrühren.", timerMin: 0, timerSec: 0, assignedIngIds: [2, 7, 8] },
]

export default function RecipeEditorScreen({ mode = "edit" }: { mode?: "create" | "edit" }) {
  const [title,       setTitle]       = useState(mode === "create" ? "" : "Apfel Zimt-Muffins")
  const [variant,     setVariant]     = useState(mode === "create" ? "Normal (Basis)" : "Normal (Basis)")
  const [portions,    setPortions]    = useState(mode === "create" ? 4 : 12)
  const [prepTime,    setPrepTime]    = useState(mode === "create" ? "" : "40")
  const [difficulty,  setDifficulty]  = useState("Leicht")
  const [imagePreview, setImagePreview] = useState<string | null>(
    mode === "edit"
      ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.10.09-Tc1YVxzLITKq7LkGUOF6SltMwsiSiv.png"
      : null
  )
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    mode === "create" ? [] : INITIAL_INGREDIENTS
  )
  const [steps,       setSteps]       = useState<Step[]>(
    mode === "create" ? [] : INITIAL_STEPS
  )
  const [nextIngId,   setNextIngId]   = useState(INITIAL_INGREDIENTS.length + 1)
  const [nextStepId,  setNextStepId]  = useState(INITIAL_STEPS.length + 1)
  const fileInputRef = useRef<HTMLInputElement>(null)

  /* ── Image helpers ── */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setImagePreview(ev.target?.result as string)
    reader.readAsDataURL(file)
  }
  const removeImage = () => {
    setImagePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  /* ── Ingredient helpers ── */
  const updateIngredient = (id: number, field: keyof Ingredient, value: string) =>
    setIngredients(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i))
  const removeIngredient = (id: number) => {
    setIngredients(prev => prev.filter(i => i.id !== id))
    setSteps(prev => prev.map(s => ({ ...s, assignedIngIds: s.assignedIngIds.filter(x => x !== id) })))
  }
  const addIngredient = () => {
    setIngredients(prev => [...prev, { id: nextIngId, name: "", amount: "", unit: "" }])
    setNextIngId(n => n + 1)
  }

  /* ── Step helpers ── */
  const updateStep = (id: number, field: keyof Step, value: unknown) =>
    setSteps(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s))
  const removeStep = (id: number) =>
    setSteps(prev => prev.filter(s => s.id !== id))
  const addStep = () => {
    setSteps(prev => [...prev, { id: nextStepId, text: "", timerMin: 0, timerSec: 0, assignedIngIds: [] }])
    setNextStepId(n => n + 1)
  }
  const toggleStepIngredient = (stepId: number, ingId: number) =>
    setSteps(prev => prev.map(s => {
      if (s.id !== stepId) return s
      const already = s.assignedIngIds.includes(ingId)
      return { ...s, assignedIngIds: already ? s.assignedIngIds.filter(x => x !== ingId) : [...s.assignedIngIds, ingId] }
    }))

  const heading  = mode === "create" ? "Rezept erstellen"    : "Rezept bearbeiten"
  const subtitle = mode === "create" ? "Neues Rezept anlegen" : "Änderungen speichern oder verwerfen"

  return (
    <>
      <style>{`
        /* ─────────────────────────────────────────────
           DESIGN TOKENS — verbatim from Home / Collection / Profile / Recipe Detail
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
        .re-app {
          position: relative;
          max-width: 430px;
          min-height: 100dvh;
          margin: 0 auto;
          background: var(--bg);
          display: flex;
          flex-direction: column;
        }

        /* ── TOP BAR — identical to all approved screens ── */
        .re-topbar {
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
        .re-topbar__logo {
          width: 36px;
          height: 36px;
          border-radius: var(--r-sm);
          flex-shrink: 0;
          object-fit: cover;
        }
        .re-topbar__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          flex: 1;
        }
        .re-topbar__back {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: 'Inter', system-ui, sans-serif;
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
        .re-topbar__back svg {
          width: 16px; height: 16px;
          stroke: var(--brand); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }

        /* ── SCROLL AREA ── */
        .re-scroll {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          padding-bottom: 32px;
        }

        /* ── PAGE HEADING BLOCK ── */
        .re-heading-block {
          padding: 22px var(--page-h) 4px;
        }
        .re-heading-block__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 22px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          margin: 0 0 4px;
          line-height: 1.2;
        }
        .re-heading-block__sub {
          font-size: 13px;
          font-weight: 400;
          color: var(--text-tertiary);
          margin: 0;
          line-height: 1.4;
        }

        /* ── CONTENT STACK ── */
        .re-stack {
          padding: 20px var(--page-h) 0;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* ── SECTION HEADING — same Lora style as all approved screens ── */
        .re-section-title {
          font-family: 'Lora', Georgia, serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          margin: 0 0 12px;
        }

        /* ── CARD WRAPPER — same surface/border/radius/shadow as all cards ── */
        .re-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }

        /* ── FORM FIELD ROW inside a card ── */
        .re-field-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 18px;
          min-height: 52px;
          border-bottom: 1px solid var(--border);
        }
        .re-field-row:last-child { border-bottom: none; }
        .re-field-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          flex-shrink: 0;
          width: 108px;
          line-height: 1.3;
        }
        .re-field-input {
          flex: 1;
          min-width: 0;
          height: 36px;
          border: none;
          background: transparent;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 400;
          color: var(--text-primary);
          outline: none;
          padding: 0;
        }
        .re-field-input::placeholder { color: var(--text-tertiary); }
        .re-field-select {
          flex: 1;
          height: 36px;
          border: none;
          background: transparent;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          color: var(--text-primary);
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239e9e9b' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0 center;
          padding-right: 20px;
          outline: none;
          cursor: pointer;
        }
        .re-portion-controls {
          display: flex;
          align-items: center;
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          overflow: hidden;
          background: var(--surface-2);
          height: 36px;
        }
        .re-portion-btn {
          width: 36px; height: 36px;
          border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 18px; font-weight: 400;
          color: var(--text-secondary); line-height: 1;
          transition: background 0.12s;
          -webkit-tap-highlight-color: transparent; flex-shrink: 0;
        }
        .re-portion-btn:active { background: var(--border); }
        .re-portion-divider {
          width: 1px; height: 20px;
          background: var(--border); flex-shrink: 0;
        }
        .re-portion-value {
          width: 40px; text-align: center;
          font-size: 14px; font-weight: 600;
          color: var(--text-primary);
          font-family: 'Inter', system-ui, sans-serif; flex-shrink: 0;
        }

        /* ── IMAGE UPLOAD AREA ── */
        .re-image-zone {
          position: relative;
          border-radius: var(--r-xl);
          overflow: hidden;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
        }
        /* Empty state — dashed upload prompt */
        .re-image-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 180px;
          border: 1.5px dashed var(--border-strong);
          border-radius: var(--r-xl);
          background: var(--surface);
          cursor: pointer;
          padding: 28px 20px;
          transition: border-color 0.15s, background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .re-image-empty:hover { border-color: var(--brand); background: var(--brand-light); }
        .re-image-empty__icon {
          width: 40px; height: 40px;
          border-radius: var(--r-md);
          background: var(--brand-light);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .re-image-empty__icon svg {
          width: 20px; height: 20px;
          stroke: var(--brand); fill: none;
          stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round;
        }
        .re-image-empty__label {
          font-size: 14px; font-weight: 500;
          color: var(--text-secondary); text-align: center; line-height: 1.4;
        }
        .re-image-empty__hint {
          font-size: 12px; color: var(--text-tertiary);
          text-align: center; line-height: 1.3;
        }
        /* Filled state — cover preview */
        .re-image-preview {
          position: relative;
          width: 100%;
          height: 200px;
        }
        .re-image-preview__img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
        }
        .re-image-preview__actions {
          position: absolute;
          bottom: 12px; right: 12px;
          display: flex; gap: 8px;
        }
        .re-image-btn {
          height: 34px;
          padding: 0 14px;
          border-radius: var(--r-full);
          border: none;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 12px; font-weight: 600;
          cursor: pointer;
          display: flex; align-items: center; gap: 6px;
          -webkit-tap-highlight-color: transparent;
          transition: opacity 0.15s;
          box-shadow: 0 2px 8px rgba(0,0,0,.18);
        }
        .re-image-btn:active { opacity: .8; }
        .re-image-btn--change {
          background: var(--surface);
          color: var(--text-primary);
        }
        .re-image-btn--remove {
          background: var(--red-light);
          color: var(--red);
        }
        .re-image-btn svg {
          width: 13px; height: 13px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }
        input[type="file"].re-file-input {
          display: none;
        }

        /* ── INGREDIENT ROWS ── */
        .re-ing-list { display: flex; flex-direction: column; }
        .re-ing-row {
          display: grid;
          grid-template-columns: 1fr 68px 56px 36px;
          align-items: center;
          min-height: 48px;
          border-bottom: 1px solid var(--border);
        }
        .re-ing-row:last-child { border-bottom: none; }
        .re-ing-input {
          height: 48px; border: none; background: transparent;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px; color: var(--text-primary);
          outline: none; padding: 0 10px 0 18px; width: 100%;
        }
        .re-ing-input::placeholder { color: var(--text-tertiary); }
        .re-ing-input--amount {
          padding: 0 8px; text-align: right; font-weight: 500;
          border-left: 1px solid var(--border);
        }
        .re-ing-input--unit {
          padding: 0 6px; font-size: 13px;
          color: var(--text-secondary);
          border-left: 1px solid var(--border);
        }
        .re-ing-remove {
          width: 36px; height: 48px;
          display: flex; align-items: center; justify-content: center;
          border: none; background: transparent;
          cursor: pointer; padding: 0;
          border-left: 1px solid var(--border);
          -webkit-tap-highlight-color: transparent; flex-shrink: 0;
        }
        .re-ing-remove svg {
          width: 15px; height: 15px;
          stroke: var(--text-tertiary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          transition: stroke 0.15s;
        }
        .re-ing-remove:active svg { stroke: var(--red); }
        .re-ing-col-header {
          display: grid;
          grid-template-columns: 1fr 68px 56px 36px;
          padding: 0;
          border-bottom: 1px solid var(--border);
          min-height: 30px;
          align-items: center;
          background: var(--surface-2);
        }
        .re-ing-col-header span {
          font-size: 10px; font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase; letter-spacing: 0.07em;
          padding: 0 10px 0 18px;
        }
        .re-ing-col-header span:nth-child(2) { padding-left: 8px; text-align: right; border-left: 1px solid var(--border); }
        .re-ing-col-header span:nth-child(3) { padding-left: 6px; border-left: 1px solid var(--border); }
        .re-ing-col-header span:nth-child(4) { border-left: 1px solid var(--border); }

        /* ── ADD ROW BUTTON ── */
        .re-add-row {
          display: flex; align-items: center; gap: 8px;
          width: 100%; padding: 13px 18px;
          border: none; background: transparent; cursor: pointer;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px; font-weight: 500; color: var(--brand);
          border-top: 1px solid var(--border);
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s; text-align: left;
        }
        .re-add-row:active { background: var(--brand-light); }
        .re-add-row svg {
          width: 16px; height: 16px;
          stroke: var(--brand); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* ── STEP CARDS ── */
        .re-steps-list { display: flex; flex-direction: column; gap: 10px; }
        .re-step-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }

        /* step card header row */
        .re-step-card__head {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 11px 12px 11px 18px;
          border-bottom: 1px solid var(--border);
          background: var(--surface-2);
          gap: 10px;
        }
        .re-step-card__head-left {
          display: flex; align-items: center; gap: 8px;
          flex: 1; min-width: 0;
        }
        .re-step-card__num {
          width: 22px; height: 22px;
          border-radius: 50%;
          background: var(--brand-light);
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; font-weight: 700;
          color: var(--brand); flex-shrink: 0;
        }
        .re-step-card__label {
          font-size: 11px; font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase; letter-spacing: 0.07em;
        }

        /* ── TIMER CONTROL — compact, integrated, same control language ── */
        .re-step-timer {
          display: flex; align-items: center; gap: 6px;
          flex-shrink: 0;
        }
        .re-step-timer__icon {
          width: 14px; height: 14px;
          stroke: var(--text-tertiary); fill: none;
          stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }
        .re-step-timer__controls {
          display: flex; align-items: center; gap: 0;
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          overflow: hidden;
          background: var(--surface);
          height: 28px;
        }
        .re-timer-unit {
          display: flex; align-items: center; gap: 0;
        }
        .re-timer-btn {
          width: 22px; height: 28px;
          border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: var(--text-tertiary);
          font-size: 14px; font-weight: 500; line-height: 1;
          transition: background 0.12s;
          -webkit-tap-highlight-color: transparent; flex-shrink: 0;
        }
        .re-timer-btn:active { background: var(--brand-light); color: var(--brand); }
        .re-timer-val {
          min-width: 26px; text-align: center;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 12px; font-weight: 600;
          color: var(--text-primary); flex-shrink: 0;
          user-select: none;
        }
        .re-timer-sep {
          font-size: 12px; font-weight: 500;
          color: var(--text-tertiary);
          padding: 0 1px; flex-shrink: 0;
          border-left: 1px solid var(--border);
        }
        .re-timer-divider {
          width: 1px; height: 18px;
          background: var(--border); flex-shrink: 0;
        }

        /* step remove button */
        .re-step-remove {
          width: 28px; height: 28px;
          display: flex; align-items: center; justify-content: center;
          border: none; background: transparent; cursor: pointer; padding: 0;
          border-radius: var(--r-sm);
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s; flex-shrink: 0;
        }
        .re-step-remove:active { background: var(--red-light); }
        .re-step-remove svg {
          width: 15px; height: 15px;
          stroke: var(--text-tertiary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          transition: stroke 0.15s;
        }
        .re-step-remove:active svg { stroke: var(--red); }

        /* step textarea */
        .re-step-card__textarea {
          width: 100%; min-height: 80px;
          padding: 14px 18px;
          border: none; background: transparent;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px; line-height: 1.6;
          color: var(--text-primary); outline: none;
          resize: none; display: block;
          border-bottom: 1px solid var(--border);
        }
        .re-step-card__textarea::placeholder { color: var(--text-tertiary); }

        /* ── INGREDIENT CHIPS PER STEP — selectable from the ingredient list ── */
        .re-step-ing {
          padding: 12px 16px 14px;
        }
        .re-step-ing__label {
          font-size: 10px; font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase; letter-spacing: 0.08em;
          margin-bottom: 9px;
          display: flex; align-items: center; gap: 6px;
        }
        .re-step-ing__label svg {
          width: 11px; height: 11px;
          stroke: var(--text-tertiary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
        }
        .re-step-ing__chips {
          display: flex; flex-wrap: wrap; gap: 6px;
        }
        /* unselected ingredient chip */
        .re-ing-chip {
          display: inline-flex; align-items: center; gap: 5px;
          height: 28px; padding: 0 10px;
          border-radius: var(--r-full);
          border: 1px solid var(--border);
          background: var(--surface);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 12px; font-weight: 400;
          color: var(--text-secondary);
          cursor: pointer;
          transition: border-color 0.12s, background 0.12s, color 0.12s;
          -webkit-tap-highlight-color: transparent;
          user-select: none;
          white-space: nowrap;
          max-width: 140px; overflow: hidden; text-overflow: ellipsis;
        }
        .re-ing-chip:active { background: var(--brand-light); border-color: var(--brand); }
        /* selected ingredient chip */
        .re-ing-chip--on {
          background: var(--brand-light);
          border-color: var(--brand);
          color: var(--brand-dark);
          font-weight: 500;
        }
        .re-ing-chip--on::before {
          content: '';
          display: inline-block;
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--brand);
          flex-shrink: 0;
        }
        /* empty chips hint */
        .re-step-ing__empty {
          font-size: 12px; color: var(--text-tertiary);
          font-style: italic;
        }

        /* ── ADD STEP BUTTON ── */
        .re-add-step {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          width: 100%; height: 48px;
          border: 1.5px dashed var(--border-strong);
          border-radius: var(--r-xl);
          background: transparent; cursor: pointer;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px; font-weight: 500; color: var(--brand);
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s, border-color 0.12s;
        }
        .re-add-step:active { background: var(--brand-light); border-color: var(--brand); }
        .re-add-step svg {
          width: 16px; height: 16px;
          stroke: var(--brand); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* ── ACTION ZONE ── */
        .re-action-zone {
          padding: 24px var(--page-h) 0;
          display: flex; flex-direction: column; gap: 10px;
        }
        .re-btn-save {
          width: 100%; height: 52px;
          border-radius: var(--r-lg); border: none;
          background: var(--brand); color: #fff;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 15px; font-weight: 600; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          letter-spacing: -0.01em;
          transition: background 0.15s;
          box-shadow: 0 2px 8px rgba(74,124,111,.20);
          -webkit-tap-highlight-color: transparent;
        }
        .re-btn-save:active { background: var(--brand-dark); }
        .re-btn-save svg {
          width: 18px; height: 18px;
          stroke: #fff; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }
        .re-btn-cancel {
          width: 100%; height: 46px;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          background: var(--surface); color: var(--text-secondary);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px; font-weight: 500; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .re-btn-cancel:active { background: var(--surface-2); }

        /* destructive zone — visually separated */
        .re-action-divider {
          height: 1px; background: var(--border);
          margin: 4px 0;
        }
        .re-btn-delete {
          width: 100%; height: 46px;
          border-radius: var(--r-lg);
          border: 1px solid transparent;
          background: var(--red-light); color: var(--red);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px; font-weight: 500; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 7px;
          transition: background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .re-btn-delete:active { background: #f5dbd8; }
        .re-btn-delete svg {
          width: 16px; height: 16px;
          stroke: var(--red); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }
      `}</style>

      <div className="re-app">

        {/* ── TOP BAR — identical markup to all approved screens ── */}
        <header className="re-topbar">
          <img
            className="re-topbar__logo"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/icon-512x512-WrI3tdHNsk4tBobzNWMVE4c6ybyFun.png"
            alt="Meine Kochsammlung Logo"
          />
          <span className="re-topbar__title">Meine Kochsammlung</span>
          <button className="re-topbar__back" aria-label="Zurück">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Zurück
          </button>
        </header>

        {/* ── SCROLLABLE CONTENT ── */}
        <main className="re-scroll">

          {/* ── PAGE HEADING ── */}
          <div className="re-heading-block">
            <h1 className="re-heading-block__title">{heading}</h1>
            <p className="re-heading-block__sub">{subtitle}</p>
          </div>

          <div className="re-stack">

            {/* ────────────────────────────────────
                1. GRUNDDATEN
            ──────────────────────────────────── */}
            <section aria-labelledby="re-basics-heading">
              <h2 className="re-section-title" id="re-basics-heading">Grunddaten</h2>
              <div className="re-card">
                {/* Name */}
                <div className="re-field-row">
                  <label className="re-field-label" htmlFor="re-title">Name</label>
                  <input
                    id="re-title"
                    className="re-field-input"
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Rezeptname"
                  />
                </div>
                {/* Variante */}
                <div className="re-field-row">
                  <label className="re-field-label" htmlFor="re-variant">Variante</label>
                  <input
                    id="re-variant"
                    className="re-field-input"
                    type="text"
                    value={variant}
                    onChange={e => setVariant(e.target.value)}
                    placeholder="z. B. Normal (Basis)"
                  />
                </div>
                {/* Portionen */}
                <div className="re-field-row">
                  <span className="re-field-label">Portionen</span>
                  <div className="re-portion-controls">
                    <button
                      className="re-portion-btn"
                      aria-label="Portionen verringern"
                      onClick={() => setPortions(p => Math.max(1, p - 1))}
                    >−</button>
                    <div className="re-portion-divider" aria-hidden="true" />
                    <span className="re-portion-value">{portions}</span>
                    <div className="re-portion-divider" aria-hidden="true" />
                    <button
                      className="re-portion-btn"
                      aria-label="Portionen erhöhen"
                      onClick={() => setPortions(p => p + 1)}
                    >+</button>
                  </div>
                </div>
                {/* Zubereitungszeit */}
                <div className="re-field-row">
                  <label className="re-field-label" htmlFor="re-time">Zeit (min)</label>
                  <input
                    id="re-time"
                    className="re-field-input"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    value={prepTime}
                    onChange={e => setPrepTime(e.target.value)}
                    placeholder="z. B. 40"
                  />
                </div>
                {/* Schwierigkeitsgrad */}
                <div className="re-field-row">
                  <label className="re-field-label" htmlFor="re-diff">Schwierigkeit</label>
                  <select
                    id="re-diff"
                    className="re-field-select"
                    value={difficulty}
                    onChange={e => setDifficulty(e.target.value)}
                  >
                    <option>Leicht</option>
                    <option>Mittel</option>
                    <option>Schwer</option>
                  </select>
                </div>
              </div>
            </section>

            {/* ────────────────────────────────────
                2. BILD
            ──────────────────────────────────── */}
            <section aria-labelledby="re-image-heading">
              <h2 className="re-section-title" id="re-image-heading">Bild</h2>

              {/* Hidden native file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="re-file-input"
                onChange={handleImageChange}
                aria-label="Bild auswählen"
              />

              {imagePreview ? (
                /* Filled: cover preview with overlay actions */
                <div className="re-image-zone">
                  <div className="re-image-preview">
                    <img
                      className="re-image-preview__img"
                      src={imagePreview}
                      alt="Vorschau Rezeptbild"
                    />
                    <div className="re-image-preview__actions">
                      <button
                        className="re-image-btn re-image-btn--change"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        Ändern
                      </button>
                      <button
                        className="re-image-btn re-image-btn--remove"
                        onClick={removeImage}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14H6L5 6" />
                        </svg>
                        Entfernen
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Empty: dashed upload zone */
                <button
                  className="re-image-empty"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Bild hinzufügen"
                >
                  <div className="re-image-empty__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                  <span className="re-image-empty__label">Bild hinzufügen</span>
                  <span className="re-image-empty__hint">Tippe hier, um ein Foto auszuwählen</span>
                </button>
              )}
            </section>

            {/* ────────────────────────────────────
                3. ZUTATEN
            ──────────────────────────────────── */}
            <section aria-labelledby="re-ing-heading">
              <h2 className="re-section-title" id="re-ing-heading">Zutaten</h2>
              <div className="re-card">
                {/* Column headers */}
                <div className="re-ing-col-header" aria-hidden="true">
                  <span>Zutat</span>
                  <span>Menge</span>
                  <span>Einheit</span>
                  <span />
                </div>
                {/* Ingredient rows */}
                <div className="re-ing-list" role="list">
                  {ingredients.length === 0 && (
                    <div style={{ padding: "16px 18px", fontSize: 13, color: "var(--text-tertiary)", fontStyle: "italic" }}>
                      Noch keine Zutaten.
                    </div>
                  )}
                  {ingredients.map(ing => (
                    <div className="re-ing-row" key={ing.id} role="listitem">
                      <input
                        className="re-ing-input"
                        type="text"
                        value={ing.name}
                        onChange={e => updateIngredient(ing.id, "name", e.target.value)}
                        placeholder="Zutat"
                        aria-label="Zutatname"
                      />
                      <input
                        className="re-ing-input re-ing-input--amount"
                        type="text"
                        inputMode="decimal"
                        value={ing.amount}
                        onChange={e => updateIngredient(ing.id, "amount", e.target.value)}
                        placeholder="—"
                        aria-label="Menge"
                      />
                      <input
                        className="re-ing-input re-ing-input--unit"
                        type="text"
                        value={ing.unit}
                        onChange={e => updateIngredient(ing.id, "unit", e.target.value)}
                        placeholder="g"
                        aria-label="Einheit"
                      />
                      <button
                        className="re-ing-remove"
                        onClick={() => removeIngredient(ing.id)}
                        aria-label={`${ing.name || "Zutat"} entfernen`}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
                {/* Add ingredient */}
                <button className="re-add-row" onClick={addIngredient}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  Zutat hinzufügen
                </button>
              </div>
            </section>

            {/* ────────────────────────────────────
                4. ZUBEREITUNG
            ──────────────────────────────────── */}
            <section aria-labelledby="re-steps-heading">
              <h2 className="re-section-title" id="re-steps-heading">Zubereitung</h2>
              <div className="re-steps-list" role="list">
                {steps.map((step, idx) => (
                  <div className="re-step-card" key={step.id} role="listitem">

                    {/* ── STEP HEADER: number + label + timer + remove ── */}
                    <div className="re-step-card__head">
                      <div className="re-step-card__head-left">
                        <span className="re-step-card__num" aria-hidden="true">{idx + 1}</span>
                        <span className="re-step-card__label">Schritt {idx + 1}</span>
                      </div>

                      {/* Compact timer control */}
                      <div className="re-step-timer" role="group" aria-label={`Timer für Schritt ${idx + 1}`}>
                        {/* clock icon */}
                        <svg className="re-step-timer__icon" viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        <div className="re-step-timer__controls">
                          {/* Minutes */}
                          <div className="re-timer-unit">
                            <button
                              className="re-timer-btn"
                              onClick={() => updateStep(step.id, "timerMin", Math.max(0, step.timerMin - 1))}
                              aria-label="Minuten verringern"
                            >−</button>
                            <span className="re-timer-val" aria-label={`${step.timerMin} Minuten`}>
                              {String(step.timerMin).padStart(2, "0")}
                            </span>
                            <button
                              className="re-timer-btn"
                              onClick={() => updateStep(step.id, "timerMin", Math.min(99, step.timerMin + 1))}
                              aria-label="Minuten erhöhen"
                            >+</button>
                          </div>
                          {/* separator */}
                          <span className="re-timer-sep" aria-hidden="true">:</span>
                          {/* Seconds */}
                          <div className="re-timer-unit">
                            <button
                              className="re-timer-btn"
                              onClick={() => updateStep(step.id, "timerSec", step.timerSec === 0 ? 45 : step.timerSec - 15)}
                              aria-label="Sekunden verringern"
                            >−</button>
                            <span className="re-timer-val" aria-label={`${step.timerSec} Sekunden`}>
                              {String(step.timerSec).padStart(2, "0")}
                            </span>
                            <button
                              className="re-timer-btn"
                              onClick={() => updateStep(step.id, "timerSec", (step.timerSec + 15) % 60)}
                              aria-label="Sekunden erhöhen"
                            >+</button>
                          </div>
                        </div>
                      </div>

                      {/* Remove step */}
                      <button
                        className="re-step-remove"
                        onClick={() => removeStep(step.id)}
                        aria-label={`Schritt ${idx + 1} entfernen`}
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14H6L5 6" />
                          <path d="M10 11v6M14 11v6" />
                          <path d="M9 6V4h6v2" />
                        </svg>
                      </button>
                    </div>

                    {/* ── INSTRUCTION TEXTAREA ── */}
                    <textarea
                      className="re-step-card__textarea"
                      value={step.text}
                      onChange={e => updateStep(step.id, "text", e.target.value)}
                      placeholder="Zubereitungsschritt beschreiben …"
                      rows={3}
                      aria-label={`Anweisung für Schritt ${idx + 1}`}
                    />

                    {/* ── INGREDIENT CHIP ASSIGNMENT ── */}
                    <div className="re-step-ing">
                      <div className="re-step-ing__label">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M3 11l19-9-9 19-2-8-8-2z" />
                        </svg>
                        Verwendete Zutaten
                      </div>
                      {ingredients.length === 0 ? (
                        <p className="re-step-ing__empty">Erst Zutaten oben anlegen.</p>
                      ) : (
                        <div className="re-step-ing__chips" role="group" aria-label="Zutaten für diesen Schritt auswählen">
                          {ingredients.map(ing => {
                            const isOn = step.assignedIngIds.includes(ing.id)
                            return (
                              <button
                                key={ing.id}
                                className={`re-ing-chip${isOn ? " re-ing-chip--on" : ""}`}
                                onClick={() => toggleStepIngredient(step.id, ing.id)}
                                aria-pressed={isOn}
                                aria-label={`${ing.name || "Zutat"} ${isOn ? "abwählen" : "auswählen"}`}
                              >
                                {ing.name || "Zutat"}
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>

                  </div>
                ))}
              </div>

              {/* Add step */}
              <button className="re-add-step" onClick={addStep} style={{ marginTop: steps.length > 0 ? 0 : 0 }}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Schritt hinzufügen
              </button>
            </section>

            {/* ────────────────────────────────────
                5. AKTIONEN
            ──────────────────────────────────── */}
            <div className="re-action-zone">
              {/* Primary: Speichern */}
              <button className="re-btn-save">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Speichern
              </button>
              {/* Secondary: Abbrechen */}
              <button className="re-btn-cancel">
                Abbrechen
              </button>
              {/* Destructive — only in edit mode, visually isolated */}
              {mode === "edit" && (
                <>
                  <div className="re-action-divider" aria-hidden="true" />
                  <button className="re-btn-delete">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6M14 11v6" />
                      <path d="M9 6V4h6v2" />
                    </svg>
                    Rezept löschen
                  </button>
                </>
              )}
            </div>

          </div>{/* /re-stack */}
        </main>{/* /re-scroll */}

      </div>{/* /re-app */}
    </>
  )
}

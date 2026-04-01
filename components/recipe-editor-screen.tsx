"use client"

import { useState, useRef } from "react"

/*
  The Recipe Editor inherits the approved design system verbatim:
  same --brand green (#4a7c6f), Inter + Lora fonts, --bg warm off-white (#f5f4f1),
  white surface cards with 1px --border, --r-xl 20px radius, --shadow-sm elevation,
  and the identical top-bar, section-title, field-row, chip, and button language
  used across Home, Collection, Profile, and Recipe Detail. No new colors,
  typefaces, radii, or spatial rhythms are introduced.
*/

type Ingredient    = { id: number; name: string; amount: string; unit: string }
type StepIngredient = { id: number; name: string; amount: string; unit: string }
type Timer         = { label: string; mm: number; ss: number } | null
type Step          = {
  id: number
  text: string
  timer: Timer
  ingredients: StepIngredient[]
  nextIngId: number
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
  {
    id: 1,
    text: "Backofen auf 190 °C Ober- und Unterhitze vorheizen.",
    timer: { label: "Vorheizen", mm: 10, ss: 0 },
    ingredients: [],
    nextIngId: 1,
  },
  {
    id: 2,
    text: "Äpfel waschen, halbieren, entkernen und in kleine Würfel schneiden.",
    timer: null,
    ingredients: [{ id: 1, name: "Apfel", amount: "1", unit: "Stk." }],
    nextIngId: 2,
  },
  {
    id: 3,
    text: "Butter mit Zucker ca. 3 Minuten schaumig schlagen. Nacheinander die Eier unterrühren und den Joghurt hinzugeben.",
    timer: { label: "Schaumig schlagen", mm: 3, ss: 0 },
    ingredients: [
      { id: 1, name: "Butter",  amount: "225", unit: "g"    },
      { id: 2, name: "Zucker",  amount: "210", unit: "g"    },
      { id: 3, name: "Eier",    amount: "3",   unit: "Stk." },
      { id: 4, name: "Joghurt", amount: "100", unit: "g"    },
    ],
    nextIngId: 5,
  },
  {
    id: 4,
    text: "Mehl, Backpulver, eine Prise Salz und Zimt unterrühren. Anschließend die Apfelstücke unterheben.",
    timer: null,
    ingredients: [
      { id: 1, name: "Mehl",       amount: "280", unit: "g"  },
      { id: 2, name: "Backpulver", amount: "2",   unit: "TL" },
      { id: 3, name: "Zimt",       amount: "2",   unit: "TL" },
    ],
    nextIngId: 4,
  },
]

type EditorTab = "allgemein" | "varianten" | "variante"

export default function RecipeEditorScreen({ mode = "edit" }: { mode?: "create" | "edit" }) {

  /* ── Top-level tab ── */
  const [activeTab, setActiveTab] = useState<EditorTab>("allgemein")

  /* ── General fields ── */
  const [titel,           setTitel]           = useState(mode === "create" ? "" : "Apfel Zimt-Muffins")
  const [beschreibung,    setBeschreibung]     = useState(mode === "create" ? "" : "Saftige Muffins mit frischen Äpfeln und warmem Zimt – perfekt für den Herbst.")
  const [defaultVariante, setDefaultVariante] = useState("Normal (Basis)")

  /* ── Variant metadata ── */
  const [variantTitle, setVariantTitle] = useState(mode === "create" ? "" : "Normal (Basis)")
  const [isDefault,    setIsDefault]    = useState(true)
  const [portions,     setPortions]     = useState(mode === "create" ? 4 : 12)
  const [difficulty,   setDifficulty]   = useState("Leicht")
  const [prepTime,     setPrepTime]     = useState(mode === "create" ? "" : "20")
  const [cookTime,     setCookTime]     = useState(mode === "create" ? "" : "20")
  const [restTime,     setRestTime]     = useState(mode === "create" ? "" : "0")

  /* ── Image ── */
  const [imagePreview, setImagePreview] = useState<string | null>(
    mode === "edit"
      ? "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bildschirmfoto%202026-03-31%20um%2011.10.09-Tc1YVxzLITKq7LkGUOF6SltMwsiSiv.png"
      : null
  )
  const fileInputRef = useRef<HTMLInputElement>(null)

  /* ── Nutrition ── */
  const [kcal,    setKcal]    = useState(mode === "create" ? "" : "218")
  const [protein, setProtein] = useState(mode === "create" ? "" : "4")
  const [carbs,   setCarbs]   = useState(mode === "create" ? "" : "31")
  const [fat,     setFat]     = useState(mode === "create" ? "" : "9")

  /* ── Total ingredients ── */
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    mode === "create" ? [] : INITIAL_INGREDIENTS
  )
  const [nextIngId, setNextIngId] = useState(INITIAL_INGREDIENTS.length + 1)

  /* ── Steps ── */
  const [steps,      setSteps]      = useState<Step[]>(mode === "create" ? [] : INITIAL_STEPS)
  const [nextStepId, setNextStepId] = useState(INITIAL_STEPS.length + 1)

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

  /* ── Total ingredient helpers ── */
  const updateIngredient = (id: number, field: keyof Ingredient, value: string) =>
    setIngredients(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i))
  const removeIngredient = (id: number) =>
    setIngredients(prev => prev.filter(i => i.id !== id))
  const addIngredient = () => {
    setIngredients(prev => [...prev, { id: nextIngId, name: "", amount: "", unit: "" }])
    setNextIngId(n => n + 1)
  }

  /* ── Step helpers ── */
  const updateStep = (id: number, field: "text", value: string) =>
    setSteps(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s))
  const removeStep = (id: number) =>
    setSteps(prev => prev.filter(s => s.id !== id))
  const addStep = () => {
    setSteps(prev => [...prev, { id: nextStepId, text: "", timer: null, ingredients: [], nextIngId: 1 }])
    setNextStepId(n => n + 1)
  }

  /* ── Step timer helpers ── */
  const addTimer = (stepId: number) =>
    setSteps(prev => prev.map(s => s.id === stepId ? { ...s, timer: { label: "", mm: 0, ss: 0 } } : s))
  const removeTimer = (stepId: number) =>
    setSteps(prev => prev.map(s => s.id === stepId ? { ...s, timer: null } : s))
  const updateTimer = (stepId: number, field: keyof NonNullable<Timer>, value: string | number) =>
    setSteps(prev => prev.map(s => {
      if (s.id !== stepId || !s.timer) return s
      return { ...s, timer: { ...s.timer, [field]: value } }
    }))

  /* ── Step ingredient helpers ── */
  const addStepIngredient = (stepId: number) =>
    setSteps(prev => prev.map(s => {
      if (s.id !== stepId) return s
      return {
        ...s,
        ingredients: [...s.ingredients, { id: s.nextIngId, name: "", amount: "", unit: "" }],
        nextIngId: s.nextIngId + 1,
      }
    }))
  const updateStepIngredient = (stepId: number, ingId: number, field: keyof StepIngredient, value: string) =>
    setSteps(prev => prev.map(s => {
      if (s.id !== stepId) return s
      return { ...s, ingredients: s.ingredients.map(i => i.id === ingId ? { ...i, [field]: value } : i) }
    }))
  const removeStepIngredient = (stepId: number, ingId: number) =>
    setSteps(prev => prev.map(s => {
      if (s.id !== stepId) return s
      return { ...s, ingredients: s.ingredients.filter(i => i.id !== ingId) }
    }))

  const heading = mode === "create" ? "Rezept erstellen" : "Rezept bearbeiten"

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

        /* ── TOP BAR — identical to Recipe Detail ── */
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
          width: 36px; height: 36px;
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
          padding-bottom: 48px;
        }

        /* ── PAGE HEADING ── */
        .re-heading-block {
          padding: 24px var(--page-h) 0;
        }
        .re-heading-block__title {
          font-family: 'Lora', Georgia, serif;
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          margin: 0;
          line-height: 1.2;
        }

        /* ── EDITOR NAV TABS — "Allgemein / Varianten / Variante: Normal" ── */
        .re-editor-nav {
          padding: 16px var(--page-h) 0;
          display: flex;
          gap: 6px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
        }
        .re-editor-nav::-webkit-scrollbar { display: none; }
        .re-editor-nav__tab {
          height: 34px;
          padding: 0 14px;
          border-radius: var(--r-full);
          border: 1px solid var(--border);
          background: var(--surface);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.15s, color 0.15s, border-color 0.15s;
          -webkit-tap-highlight-color: transparent;
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .re-editor-nav__tab--active {
          background: var(--brand);
          border-color: var(--brand);
          color: #fff;
        }
        .re-editor-nav__tab svg {
          width: 12px; height: 12px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* ── CONTENT STACK ── */
        .re-stack {
          padding: 20px var(--page-h) 0;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* ── SECTION HEADING — Lora, same as Home / Collection ── */
        .re-section-title {
          font-family: 'Lora', Georgia, serif;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.01em;
          margin: 0 0 10px;
        }

        /* ── SECTION LABEL — uppercase small caps, same as Profile / Recipe Detail ── */
        .re-section-label {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin: 0 0 10px;
        }

        /* ── CARD ── */
        .re-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }

        /* ── FIELD ROW — label + input inside a card ── */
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
          width: 130px;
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
        .re-field-input--narrow {
          width: 72px;
          flex: none;
          text-align: right;
        }
        .re-field-unit {
          font-size: 13px;
          color: var(--text-tertiary);
          flex-shrink: 0;
          margin-left: 4px;
        }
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

        /* ── TEXTAREA ROW ── */
        .re-field-textarea-row {
          padding: 14px 18px;
          border-bottom: 1px solid var(--border);
        }
        .re-field-textarea-row:last-child { border-bottom: none; }
        .re-field-textarea-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 8px;
          display: block;
        }
        .re-field-textarea {
          width: 100%;
          min-height: 80px;
          border: none;
          background: transparent;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 14px;
          line-height: 1.6;
          color: var(--text-primary);
          outline: none;
          resize: none;
          padding: 0;
          display: block;
        }
        .re-field-textarea::placeholder { color: var(--text-tertiary); }

        /* Portion stepper */
        .re-stepper {
          display: flex;
          align-items: center;
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          overflow: hidden;
          background: var(--surface-2);
          height: 36px;
        }
        .re-stepper__btn {
          width: 36px; height: 36px;
          border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 18px; font-weight: 400;
          color: var(--text-secondary); line-height: 1;
          transition: background 0.12s;
          -webkit-tap-highlight-color: transparent; flex-shrink: 0;
        }
        .re-stepper__btn:active { background: var(--border); }
        .re-stepper__divider {
          width: 1px; height: 20px;
          background: var(--border); flex-shrink: 0;
        }
        .re-stepper__value {
          min-width: 40px; text-align: center;
          font-size: 14px; font-weight: 600;
          color: var(--text-primary);
          font-family: 'Inter', system-ui, sans-serif; flex-shrink: 0;
        }

        /* Standard-toggle row */
        .re-toggle-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 18px;
          min-height: 52px;
          border-bottom: 1px solid var(--border);
        }
        .re-toggle-row:last-child { border-bottom: none; }
        .re-toggle-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          flex: 1;
        }
        .re-toggle {
          position: relative;
          width: 42px; height: 24px;
          flex-shrink: 0;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .re-toggle input { opacity: 0; width: 0; height: 0; position: absolute; }
        .re-toggle__track {
          position: absolute; inset: 0;
          background: var(--border);
          border-radius: var(--r-full);
          transition: background 0.2s;
        }
        .re-toggle input:checked ~ .re-toggle__track {
          background: var(--brand);
        }
        .re-toggle__thumb {
          position: absolute;
          top: 3px; left: 3px;
          width: 18px; height: 18px;
          background: var(--surface);
          border-radius: 50%;
          box-shadow: 0 1px 3px rgba(0,0,0,.18);
          transition: left 0.2s;
        }
        .re-toggle input:checked ~ .re-toggle__thumb {
          left: 21px;
        }

        /* ── IMAGE AREA ── */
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
          width: 100%;
        }
        .re-image-empty:hover,
        .re-image-empty:focus-visible {
          border-color: var(--brand);
          background: var(--brand-light);
          outline: none;
        }
        .re-image-empty__icon {
          width: 44px; height: 44px;
          border-radius: var(--r-md);
          background: var(--brand-light);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .re-image-empty__icon svg {
          width: 22px; height: 22px;
          stroke: var(--brand); fill: none;
          stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round;
        }
        .re-image-empty__label {
          font-size: 14px; font-weight: 500;
          color: var(--text-secondary); text-align: center; line-height: 1.4;
        }
        .re-image-empty__hint {
          font-size: 12px; color: var(--text-tertiary);
          text-align: center; line-height: 1.4;
        }
        .re-image-preview {
          position: relative;
          border-radius: var(--r-xl);
          overflow: hidden;
          border: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
        }
        .re-image-preview__img {
          width: 100%; height: 210px;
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
        .re-image-btn--change { background: var(--surface); color: var(--text-primary); }
        .re-image-btn--remove { background: var(--red-light); color: var(--red); }
        .re-image-btn svg {
          width: 13px; height: 13px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }
        .re-image-hint {
          margin-top: 8px;
          font-size: 12px;
          color: var(--text-tertiary);
          line-height: 1.4;
        }
        input[type="file"].re-file-input { display: none; }

        /* ── NUTRITION GRID — same 2×2 card pattern as Recipe Detail ── */
        .re-nutrition-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .re-nutrition-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-lg);
          padding: 14px 16px;
          box-shadow: var(--shadow-sm);
        }
        .re-nutrition-card__label {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-tertiary);
          letter-spacing: 0.03em;
          margin-bottom: 8px;
        }
        .re-nutrition-card__input-row {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }
        .re-nutrition-card__input {
          font-family: 'Lora', Georgia, serif;
          font-size: 24px;
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          line-height: 1;
          border: none;
          background: transparent;
          outline: none;
          width: 100%;
          min-width: 0;
          padding: 0;
        }
        .re-nutrition-card__input::placeholder {
          color: var(--text-tertiary);
          font-size: 20px;
        }
        .re-nutrition-card__unit {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 12px;
          font-weight: 400;
          color: var(--text-tertiary);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ── INGREDIENT LIST — 4-column grid ── */
        .re-ing-col-header {
          display: grid;
          grid-template-columns: 1fr 68px 56px 36px;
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
          transition: background 0.12s;
        }
        .re-ing-remove:active { background: var(--red-light); }
        .re-ing-remove svg {
          width: 14px; height: 14px;
          stroke: var(--text-tertiary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          transition: stroke 0.15s;
        }
        .re-ing-remove:active svg { stroke: var(--red); }

        /* Add row button */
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
          width: 15px; height: 15px;
          stroke: var(--brand); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* ── STEP CARDS ── */
        .re-steps-list { display: flex; flex-direction: column; gap: 12px; }
        .re-step-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
        }

        /* Step header */
        .re-step-card__head {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 12px 12px 12px 16px;
          border-bottom: 1px solid var(--border);
          background: var(--surface-2);
          gap: 8px;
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

        /* Step remove */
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

        /* Step textarea */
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

        /* Step sub-section */
        .re-step-subsection {
          border-top: 1px solid var(--border);
        }
        .re-step-subsection__head {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 10px 16px 10px 18px;
          border-bottom: 1px solid var(--border);
          background: var(--surface);
        }
        .re-step-subsection__title {
          font-size: 11px; font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase; letter-spacing: 0.08em;
          display: flex; align-items: center; gap: 6px;
        }
        .re-step-subsection__title svg {
          width: 11px; height: 11px;
          stroke: var(--text-tertiary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* Step ingredient list (inline editable, same grid as total ingredients) */
        .re-step-ing-list { display: flex; flex-direction: column; }
        .re-step-ing-row {
          display: grid;
          grid-template-columns: 1fr 68px 56px 36px;
          align-items: center;
          min-height: 44px;
          border-bottom: 1px solid var(--border);
        }
        .re-step-ing-row:last-child { border-bottom: none; }
        .re-step-ing-empty {
          padding: 12px 18px;
          font-size: 13px; color: var(--text-tertiary);
          font-style: italic;
        }

        /* ── TIMER BLOCK ── */
        .re-timer-block {
          padding: 14px 18px;
        }
        .re-timer-block__add {
          display: flex; align-items: center; gap: 7px;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px; font-weight: 500; color: var(--brand);
          background: none; border: none; padding: 0; cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }
        .re-timer-block__add svg {
          width: 15px; height: 15px;
          stroke: var(--brand); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }
        .re-timer-fields {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .re-timer-label-row {
          display: flex; align-items: center; gap: 10px;
        }
        .re-timer-label-input {
          flex: 1; height: 36px;
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          background: var(--surface-2);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px; color: var(--text-primary);
          padding: 0 12px; outline: none;
          transition: border-color 0.15s;
        }
        .re-timer-label-input:focus { border-color: var(--brand); }
        .re-timer-label-input::placeholder { color: var(--text-tertiary); }
        .re-timer-remove {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          border: none; background: transparent; cursor: pointer; padding: 0;
          border-radius: var(--r-sm);
          -webkit-tap-highlight-color: transparent;
          transition: background 0.12s; flex-shrink: 0;
        }
        .re-timer-remove:active { background: var(--red-light); }
        .re-timer-remove svg {
          width: 15px; height: 15px;
          stroke: var(--text-tertiary); fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          transition: stroke 0.15s;
        }
        .re-timer-remove:active svg { stroke: var(--red); }
        .re-timer-mm-ss {
          display: flex; align-items: center; gap: 0;
          border: 1px solid var(--border);
          border-radius: var(--r-md);
          overflow: hidden;
          background: var(--surface-2);
          height: 40px;
          align-self: flex-start;
        }
        .re-timer-unit {
          display: flex; align-items: center;
        }
        .re-timer-unit__label {
          font-size: 11px; font-weight: 600;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0 6px 0 10px;
          line-height: 1;
        }
        .re-timer-btn {
          width: 28px; height: 40px;
          border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: var(--text-secondary);
          font-size: 16px; font-weight: 400; line-height: 1;
          transition: background 0.12s;
          -webkit-tap-highlight-color: transparent; flex-shrink: 0;
        }
        .re-timer-btn:active { background: var(--brand-light); color: var(--brand); }
        .re-timer-val {
          min-width: 30px; text-align: center;
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 15px; font-weight: 600;
          color: var(--text-primary); flex-shrink: 0;
          user-select: none;
        }
        .re-timer-sep {
          font-size: 15px; font-weight: 600;
          color: var(--text-secondary);
          padding: 0 2px; flex-shrink: 0;
          border-left: 1px solid var(--border);
          border-right: 1px solid var(--border);
          height: 100%;
          display: flex; align-items: center;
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

        /* ── VARIANT ACTIONS — utility row at section bottom ── */
        .re-variant-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
        }
        .re-variant-btn-dupe {
          flex: 1;
          height: 40px;
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          background: var(--surface);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px; font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 6px;
          transition: background 0.15s;
          -webkit-tap-highlight-color: transparent;
        }
        .re-variant-btn-dupe:active { background: var(--surface-2); }
        .re-variant-btn-dupe svg {
          width: 14px; height: 14px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }
        .re-variant-btn-delete {
          height: 40px;
          padding: 0 16px;
          border-radius: var(--r-lg);
          border: 1px solid transparent;
          background: var(--red-light);
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 13px; font-weight: 500;
          color: var(--red);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 6px;
          transition: background 0.15s;
          -webkit-tap-highlight-color: transparent;
          flex-shrink: 0;
        }
        .re-variant-btn-delete:active { background: #f5dbd8; }
        .re-variant-btn-delete svg {
          width: 14px; height: 14px;
          stroke: currentColor; fill: none;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          flex-shrink: 0;
        }

        /* ── ACTION ZONE ── */
        .re-action-zone {
          padding: 4px var(--page-h) 0;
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
          box-shadow: 0 2px 8px rgba(74,124,111,.22);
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
        .re-action-divider {
          height: 1px; background: var(--border); margin: 2px 0;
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

        {/* ── TOP BAR — same as Recipe Detail ── */}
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
          </div>

          {/* ── EDITOR NAV TABS ── */}
          <nav className="re-editor-nav" aria-label="Editor-Bereiche">
            <button
              className={`re-editor-nav__tab${activeTab === "allgemein" ? " re-editor-nav__tab--active" : ""}`}
              onClick={() => setActiveTab("allgemein")}
              aria-pressed={activeTab === "allgemein"}
            >
              Allgemein
            </button>
            <button
              className={`re-editor-nav__tab${activeTab === "varianten" ? " re-editor-nav__tab--active" : ""}`}
              onClick={() => setActiveTab("varianten")}
              aria-pressed={activeTab === "varianten"}
            >
              Varianten
            </button>
            <button
              className={`re-editor-nav__tab${activeTab === "variante" ? " re-editor-nav__tab--active" : ""}`}
              onClick={() => setActiveTab("variante")}
              aria-pressed={activeTab === "variante"}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
              {`Variante: ${variantTitle || "Normal"}`}
            </button>
          </nav>

          <div className="re-stack">

            {/* ════════════════════════════════════════
                ALLGEMEIN
            ════════════════════════════════════════ */}
            {activeTab === "allgemein" && (
              <>
                {/* ── Allgemein ── */}
                <section aria-labelledby="re-general-heading">
                  <h2 className="re-section-title" id="re-general-heading">Allgemein</h2>
                  <div className="re-card">

                    {/* Titel */}
                    <div className="re-field-row">
                      <label className="re-field-label" htmlFor="re-titel">Titel</label>
                      <input
                        id="re-titel"
                        className="re-field-input"
                        type="text"
                        value={titel}
                        onChange={e => setTitel(e.target.value)}
                        placeholder="Rezepttitel"
                      />
                    </div>

                    {/* Default-Variante */}
                    <div className="re-field-row">
                      <label className="re-field-label" htmlFor="re-default-variante">Default-Variante</label>
                      <select
                        id="re-default-variante"
                        className="re-field-select"
                        value={defaultVariante}
                        onChange={e => setDefaultVariante(e.target.value)}
                      >
                        <option>Normal (Basis)</option>
                        <option>Mit Nüssen</option>
                        <option>Glutenfrei</option>
                      </select>
                    </div>

                    {/* Beschreibung */}
                    <div className="re-field-textarea-row">
                      <label className="re-field-textarea-label" htmlFor="re-beschreibung">Beschreibung</label>
                      <textarea
                        id="re-beschreibung"
                        className="re-field-textarea"
                        value={beschreibung}
                        onChange={e => setBeschreibung(e.target.value)}
                        placeholder="Kurze Beschreibung des Rezepts …"
                        rows={3}
                      />
                    </div>

                  </div>
                </section>

                {/* ── Speichern / Abbrechen ── */}
                <div className="re-action-zone">
                  <button className="re-btn-save">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Speichern
                  </button>
                  <button className="re-btn-cancel">Abbrechen</button>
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
              </>
            )}

            {/* ════════════════════════════════════════
                VARIANTEN — list view
            ════════════════════════════════════════ */}
            {activeTab === "varianten" && (
              <>
                <section aria-labelledby="re-variants-heading">
                  <h2 className="re-section-title" id="re-variants-heading">Varianten</h2>
                  <div className="re-card">

                    {/* Existing variant row */}
                    <div
                      className="re-field-row"
                      style={{ cursor: "pointer" }}
                      role="button"
                      tabIndex={0}
                      aria-label="Variante Normal (Basis) bearbeiten"
                      onClick={() => setActiveTab("variante")}
                      onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setActiveTab("variante") }}
                    >
                      <span className="re-field-label" style={{ width: "auto", flex: 1 }}>
                        {variantTitle || "Normal (Basis)"}
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "var(--brand)", background: "var(--brand-light)", borderRadius: "var(--r-full)", padding: "2px 9px", marginRight: 8 }}>
                        Standard
                      </span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </div>

                  </div>

                  {/* Add variant button */}
                  <button
                    className="re-add-step"
                    style={{ marginTop: 12 }}
                    onClick={() => setActiveTab("variante")}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Variante hinzufügen
                  </button>
                </section>

                <div className="re-action-zone">
                  <button className="re-btn-save">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Speichern
                  </button>
                  <button className="re-btn-cancel">Abbrechen</button>
                </div>
              </>
            )}

            {/* ════════════════════════════════════════
                VARIANTE BEARBEITEN
            ════════════════════════════════════════ */}
            {activeTab === "variante" && (
              <>

                {/* ── 1. VARIANTE BEARBEITEN ── */}
                <section aria-labelledby="re-variant-heading">
                  <h2 className="re-section-title" id="re-variant-heading">Variante bearbeiten</h2>
                  <div className="re-card">

                    {/* Variantentitel */}
                    <div className="re-field-row">
                      <label className="re-field-label" htmlFor="re-variant-title">Variantentitel</label>
                      <input
                        id="re-variant-title"
                        className="re-field-input"
                        type="text"
                        value={variantTitle}
                        onChange={e => setVariantTitle(e.target.value)}
                        placeholder="z. B. Normal (Basis)"
                      />
                    </div>

                    {/* Als Standard setzen */}
                    <div className="re-toggle-row">
                      <span className="re-toggle-label" id="re-default-label">Als Standard setzen</span>
                      <label className="re-toggle" aria-labelledby="re-default-label">
                        <input
                          type="checkbox"
                          checked={isDefault}
                          onChange={e => setIsDefault(e.target.checked)}
                        />
                        <span className="re-toggle__track" aria-hidden="true" />
                        <span className="re-toggle__thumb" aria-hidden="true" />
                      </label>
                    </div>

                    {/* Basis-Portion(en) */}
                    <div className="re-field-row">
                      <span className="re-field-label" id="re-portions-label">Basis-Portion(en)</span>
                      <div className="re-stepper" role="group" aria-labelledby="re-portions-label">
                        <button
                          className="re-stepper__btn"
                          aria-label="Portionen verringern"
                          onClick={() => setPortions(p => Math.max(1, p - 1))}
                        >−</button>
                        <div className="re-stepper__divider" aria-hidden="true" />
                        <span className="re-stepper__value" aria-live="polite">{portions}</span>
                        <div className="re-stepper__divider" aria-hidden="true" />
                        <button
                          className="re-stepper__btn"
                          aria-label="Portionen erhöhen"
                          onClick={() => setPortions(p => p + 1)}
                        >+</button>
                      </div>
                    </div>

                    {/* Schwierigkeit */}
                    <div className="re-field-row">
                      <label className="re-field-label" htmlFor="re-difficulty">Schwierigkeit</label>
                      <select
                        id="re-difficulty"
                        className="re-field-select"
                        value={difficulty}
                        onChange={e => setDifficulty(e.target.value)}
                      >
                        <option>Leicht</option>
                        <option>Mittel</option>
                        <option>Schwer</option>
                      </select>
                    </div>

                    {/* Zubereitung (min) */}
                    <div className="re-field-row">
                      <label className="re-field-label" htmlFor="re-prep-time">Zubereitung (min)</label>
                      <input
                        id="re-prep-time"
                        className="re-field-input re-field-input--narrow"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        value={prepTime}
                        onChange={e => setPrepTime(e.target.value)}
                        placeholder="0"
                        aria-label="Zubereitungszeit in Minuten"
                      />
                    </div>

                    {/* Backen/Kochen (min) */}
                    <div className="re-field-row">
                      <label className="re-field-label" htmlFor="re-cook-time">Backen/Kochen (min)</label>
                      <input
                        id="re-cook-time"
                        className="re-field-input re-field-input--narrow"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        value={cookTime}
                        onChange={e => setCookTime(e.target.value)}
                        placeholder="0"
                        aria-label="Back- oder Kochzeit in Minuten"
                      />
                    </div>

                    {/* Ruhe (min) */}
                    <div className="re-field-row">
                      <label className="re-field-label" htmlFor="re-rest-time">Ruhe (min)</label>
                      <input
                        id="re-rest-time"
                        className="re-field-input re-field-input--narrow"
                        type="number"
                        inputMode="numeric"
                        min={0}
                        value={restTime}
                        onChange={e => setRestTime(e.target.value)}
                        placeholder="0"
                        aria-label="Ruhezeit in Minuten"
                      />
                    </div>

                  </div>

                  {/* Variant utility + destructive actions */}
                  <div className="re-variant-actions">
                    <button className="re-variant-btn-dupe" type="button" aria-label="Variante duplizieren">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      Variante duplizieren
                    </button>
                    <button className="re-variant-btn-delete" type="button" aria-label="Variante löschen">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                      Löschen
                    </button>
                  </div>
                </section>

                {/* ── 2. BILD ── */}
                <section aria-labelledby="re-image-heading">
                  <h2 className="re-section-title" id="re-image-heading">Bild</h2>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="re-file-input"
                    onChange={handleImageChange}
                    aria-label="Rezeptbild auswählen"
                  />

                  {imagePreview ? (
                    <>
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
                      <p className="re-image-hint">Empfohlen: 16:9, ~1600&nbsp;px lange Kante.</p>
                    </>
                  ) : (
                    <>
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
                        <span className="re-image-empty__label">Kein Bild</span>
                        <span className="re-image-empty__hint">Tippe zum Hinzufügen &middot; JPG, PNG oder HEIC</span>
                      </button>
                      <p className="re-image-hint">Empfohlen: 16:9, ~1600&nbsp;px lange Kante.</p>
                    </>
                  )}
                </section>

                {/* ── 3. NÄHRWERTE ── */}
                <section aria-labelledby="re-nutrition-heading">
                  <h2 className="re-section-title" id="re-nutrition-heading">
                    Nährwerte
                  </h2>
                  <p className="re-section-label" style={{ marginBottom: 10 }}>
                    Pro 1 Portion
                  </p>
                  <div className="re-nutrition-grid">

                    <div className="re-nutrition-card">
                      <div className="re-nutrition-card__label">kcal</div>
                      <div className="re-nutrition-card__input-row">
                        <input
                          className="re-nutrition-card__input"
                          type="number"
                          inputMode="decimal"
                          value={kcal}
                          onChange={e => setKcal(e.target.value)}
                          placeholder="—"
                          aria-label="Kalorien pro Portion"
                        />
                        <span className="re-nutrition-card__unit">kcal</span>
                      </div>
                    </div>

                    <div className="re-nutrition-card">
                      <div className="re-nutrition-card__label">Protein</div>
                      <div className="re-nutrition-card__input-row">
                        <input
                          className="re-nutrition-card__input"
                          type="number"
                          inputMode="decimal"
                          value={protein}
                          onChange={e => setProtein(e.target.value)}
                          placeholder="—"
                          aria-label="Protein pro Portion"
                        />
                        <span className="re-nutrition-card__unit">g</span>
                      </div>
                    </div>

                    <div className="re-nutrition-card">
                      <div className="re-nutrition-card__label">KH</div>
                      <div className="re-nutrition-card__input-row">
                        <input
                          className="re-nutrition-card__input"
                          type="number"
                          inputMode="decimal"
                          value={carbs}
                          onChange={e => setCarbs(e.target.value)}
                          placeholder="—"
                          aria-label="Kohlenhydrate pro Portion"
                        />
                        <span className="re-nutrition-card__unit">g</span>
                      </div>
                    </div>

                    <div className="re-nutrition-card">
                      <div className="re-nutrition-card__label">Fett</div>
                      <div className="re-nutrition-card__input-row">
                        <input
                          className="re-nutrition-card__input"
                          type="number"
                          inputMode="decimal"
                          value={fat}
                          onChange={e => setFat(e.target.value)}
                          placeholder="—"
                          aria-label="Fett pro Portion"
                        />
                        <span className="re-nutrition-card__unit">g</span>
                      </div>
                    </div>

                  </div>
                </section>

                {/* ── 4. ZUTATEN GESAMT ── */}
                <section aria-labelledby="re-ing-heading">
                  <h2 className="re-section-title" id="re-ing-heading">Zutaten</h2>
                  <p className="re-section-label" style={{ marginBottom: 10 }}>
                    Gesamt für {portions} Basis-Portion{portions !== 1 ? "en" : ""}
                  </p>
                  <div className="re-card">
                    <div className="re-ing-col-header" aria-hidden="true">
                      <span>Zutat</span>
                      <span>Menge</span>
                      <span>Einheit</span>
                      <span />
                    </div>
                    <div role="list">
                      {ingredients.length === 0 && (
                        <p style={{ padding: "14px 18px", fontSize: 13, color: "var(--text-tertiary)", fontStyle: "italic", margin: 0 }}>
                          Noch keine Zutaten.
                        </p>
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
                    <button className="re-add-row" onClick={addIngredient}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      Zutat hinzufügen
                    </button>
                  </div>
                </section>

                {/* ── 5. ZUBEREITUNGSSCHRITTE ── */}
                <section aria-labelledby="re-steps-heading">
                  <h2 className="re-section-title" id="re-steps-heading">Zubereitungsschritte</h2>

                  <div className="re-steps-list" role="list">
                    {steps.map((step, idx) => (
                      <div className="re-step-card" key={step.id} role="listitem">

                        {/* ── STEP HEADER ── */}
                        <div className="re-step-card__head">
                          <div className="re-step-card__head-left">
                            <span className="re-step-card__num" aria-hidden="true">{idx + 1}</span>
                            <span className="re-step-card__label">Schritt {idx + 1}</span>
                          </div>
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

                        {/* ── ZUTATEN FÜR DIESEN SCHRITT ── */}
                        <div className="re-step-subsection">
                          <div className="re-step-subsection__head">
                            <span className="re-step-subsection__title">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M3 11l19-9-9 19-2-8-8-2z" />
                              </svg>
                              Zutaten für diesen Schritt
                            </span>
                          </div>

                          <div className="re-ing-col-header" aria-hidden="true" style={{ background: "var(--surface)" }}>
                            <span>Zutat</span>
                            <span>Menge</span>
                            <span>Einheit</span>
                            <span />
                          </div>

                          <div className="re-step-ing-list" role="list">
                            {step.ingredients.length === 0 && (
                              <p className="re-step-ing-empty" role="listitem">
                                Noch keine Zutaten für diesen Schritt.
                              </p>
                            )}
                            {step.ingredients.map(ing => (
                              <div className="re-step-ing-row re-ing-row" key={ing.id} role="listitem">
                                <input
                                  className="re-ing-input"
                                  type="text"
                                  value={ing.name}
                                  onChange={e => updateStepIngredient(step.id, ing.id, "name", e.target.value)}
                                  placeholder="Zutat"
                                  aria-label="Zutatname"
                                />
                                <input
                                  className="re-ing-input re-ing-input--amount"
                                  type="text"
                                  inputMode="decimal"
                                  value={ing.amount}
                                  onChange={e => updateStepIngredient(step.id, ing.id, "amount", e.target.value)}
                                  placeholder="—"
                                  aria-label="Menge"
                                />
                                <input
                                  className="re-ing-input re-ing-input--unit"
                                  type="text"
                                  value={ing.unit}
                                  onChange={e => updateStepIngredient(step.id, ing.id, "unit", e.target.value)}
                                  placeholder="g"
                                  aria-label="Einheit"
                                />
                                <button
                                  className="re-ing-remove"
                                  onClick={() => removeStepIngredient(step.id, ing.id)}
                                  aria-label={`${ing.name || "Zutat"} aus Schritt entfernen`}
                                >
                                  <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                  </svg>
                                </button>
                              </div>
                            ))}
                          </div>

                          <button
                            className="re-add-row"
                            style={{ borderTop: step.ingredients.length === 0 ? "none" : "1px solid var(--border)" }}
                            onClick={() => addStepIngredient(step.id)}
                          >
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Zutat hinzufügen
                          </button>
                        </div>

                        {/* ── TIMER (OPTIONAL) ── */}
                        <div className="re-step-subsection">
                          <div className="re-step-subsection__head">
                            <span className="re-step-subsection__title">
                              <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                              </svg>
                              Timer (optional)
                            </span>
                          </div>

                          <div className="re-timer-block">
                            {step.timer === null ? (
                              <button
                                className="re-timer-block__add"
                                onClick={() => addTimer(step.id)}
                                aria-label={`Timer für Schritt ${idx + 1} aktivieren`}
                              >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                  <line x1="12" y1="5" x2="12" y2="19" />
                                  <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                                Timer hinzufügen
                              </button>
                            ) : (
                              <div className="re-timer-fields">

                                {/* Bezeichnung + remove */}
                                <div className="re-timer-label-row">
                                  <input
                                    className="re-timer-label-input"
                                    type="text"
                                    value={step.timer.label}
                                    onChange={e => updateTimer(step.id, "label", e.target.value)}
                                    placeholder="Bezeichnung (optional)"
                                    aria-label={`Timer-Bezeichnung für Schritt ${idx + 1}`}
                                  />
                                  <button
                                    className="re-timer-remove"
                                    onClick={() => removeTimer(step.id)}
                                    aria-label={`Timer für Schritt ${idx + 1} entfernen`}
                                  >
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                      <polyline points="3 6 5 6 21 6" />
                                      <path d="M19 6l-1 14H6L5 6" />
                                      <path d="M10 11v6M14 11v6" />
                                      <path d="M9 6V4h6v2" />
                                    </svg>
                                  </button>
                                </div>

                                {/* mm:ss stepper */}
                                <div
                                  className="re-timer-mm-ss"
                                  role="group"
                                  aria-label={`Timer mm:ss für Schritt ${idx + 1}`}
                                >
                                  {/* Minutes */}
                                  <div className="re-timer-unit">
                                    <span className="re-timer-unit__label">mm</span>
                                    <button
                                      className="re-timer-btn"
                                      onClick={() => updateTimer(step.id, "mm", Math.max(0, step.timer!.mm - 1))}
                                      aria-label="Minuten verringern"
                                    >−</button>
                                    <span className="re-timer-val" aria-label={`${step.timer.mm} Minuten`}>
                                      {String(step.timer.mm).padStart(2, "0")}
                                    </span>
                                    <button
                                      className="re-timer-btn"
                                      onClick={() => updateTimer(step.id, "mm", Math.min(99, step.timer!.mm + 1))}
                                      aria-label="Minuten erhöhen"
                                    >+</button>
                                  </div>

                                  {/* Separator */}
                                  <span className="re-timer-sep" aria-hidden="true">:</span>

                                  {/* Seconds */}
                                  <div className="re-timer-unit">
                                    <span className="re-timer-unit__label">ss</span>
                                    <button
                                      className="re-timer-btn"
                                      onClick={() => updateTimer(step.id, "ss", step.timer!.ss === 0 ? 45 : step.timer!.ss - 15)}
                                      aria-label="Sekunden verringern"
                                    >−</button>
                                    <span className="re-timer-val" aria-label={`${step.timer.ss} Sekunden`}>
                                      {String(step.timer.ss).padStart(2, "0")}
                                    </span>
                                    <button
                                      className="re-timer-btn"
                                      onClick={() => updateTimer(step.id, "ss", (step.timer!.ss + 15) % 60)}
                                      aria-label="Sekunden erhöhen"
                                    >+</button>
                                  </div>
                                </div>

                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>

                  <button
                    className="re-add-step"
                    onClick={addStep}
                    style={{ marginTop: steps.length > 0 ? 12 : 0 }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Schritt hinzufügen
                  </button>
                </section>

                {/* ── AKTIONEN ── */}
                <div className="re-action-zone">
                  <button className="re-btn-save">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Speichern
                  </button>
                  <button className="re-btn-cancel">Abbrechen</button>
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

              </>
            )}

          </div>{/* /re-stack */}
        </main>{/* /re-scroll */}

      </div>{/* /re-app */}
    </>
  )
}

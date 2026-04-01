"use client"

import { useState } from "react"
import HomeScreen from "@/components/home-screen"
import CollectionScreen from "@/components/collection-screen"
import ProfileScreen from "@/components/profile-screen"
import RecipeDetailScreen from "@/components/recipe-detail-screen"
import RecipeEditorScreen from "@/components/recipe-editor-screen"
import CookModeScreen from "@/components/cook-mode-screen"
import LoginScreen from "@/components/login-screen"

export default function Home() {
  const [tab, setTab] = useState<"home" | "collection" | "profil" | "rezept" | "editor" | "kochmodus" | "login">("home")

  return (
    <>
      <style>{`
        .preview-tabs {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          display: flex;
          justify-content: center;
          gap: 6px;
          padding: 8px 12px;
          background: #1c1c1a;
        }
        .preview-tab {
          height: 30px;
          padding: 0 14px;
          border-radius: 15px;
          border: none;
          font-family: system-ui, sans-serif;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          background: #3a3a38;
          color: #ccc;
          transition: background 0.15s, color 0.15s;
        }
        .preview-tab--active {
          background: #4a7c6f;
          color: #fff;
        }
        .preview-wrap {
          padding-top: 46px;
        }
      `}</style>

      <div className="preview-tabs" role="tablist" aria-label="Screen-Vorschau">
        <button
          role="tab"
          aria-selected={tab === "home"}
          className={`preview-tab${tab === "home" ? " preview-tab--active" : ""}`}
          onClick={() => setTab("home")}
        >
          Home
        </button>
        <button
          role="tab"
          aria-selected={tab === "collection"}
          className={`preview-tab${tab === "collection" ? " preview-tab--active" : ""}`}
          onClick={() => setTab("collection")}
        >
          Collection
        </button>
        <button
          role="tab"
          aria-selected={tab === "profil"}
          className={`preview-tab${tab === "profil" ? " preview-tab--active" : ""}`}
          onClick={() => setTab("profil")}
        >
          Profil
        </button>
        <button
          role="tab"
          aria-selected={tab === "rezept"}
          className={`preview-tab${tab === "rezept" ? " preview-tab--active" : ""}`}
          onClick={() => setTab("rezept")}
        >
          Rezept
        </button>
        <button
          role="tab"
          aria-selected={tab === "editor"}
          className={`preview-tab${tab === "editor" ? " preview-tab--active" : ""}`}
          onClick={() => setTab("editor")}
        >
          Editor
        </button>
        <button
          role="tab"
          aria-selected={tab === "kochmodus"}
          className={`preview-tab${tab === "kochmodus" ? " preview-tab--active" : ""}`}
          onClick={() => setTab("kochmodus")}
        >
          Kochmodus
        </button>
        <button
          role="tab"
          aria-selected={tab === "login"}
          className={`preview-tab${tab === "login" ? " preview-tab--active" : ""}`}
          onClick={() => setTab("login")}
        >
          Login
        </button>
      </div>

      <div className="preview-wrap">
        {tab === "home"       && <HomeScreen />}
        {tab === "collection" && <CollectionScreen />}
        {tab === "profil"     && <ProfileScreen />}
        {tab === "rezept"     && <RecipeDetailScreen />}
        {tab === "editor"     && <RecipeEditorScreen mode="edit" />}
        {tab === "kochmodus"  && <CookModeScreen />}
        {tab === "login"      && <LoginScreen />}
      </div>
    </>
  )
}

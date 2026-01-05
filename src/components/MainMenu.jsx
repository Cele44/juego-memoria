"use client"

import { GAME_LEVELS } from "../utils/game-utils"
import "./MainMenu.css"

export function MainMenu({ onStartGame, onStartProgressive }) {
  return (
    <div className="main-menu">
      <div className="menu-container">
        <header className="menu-header">
          <h1 className="game-title">🧠 Juego de Memoria</h1>
          <p className="game-subtitle">Encuentra todos los pares y pon a prueba tu memoria</p>
        </header>

        <div className="menu-content">
          <div className="game-modes">
            <div className="mode-section">
              <h2>🎯 Modo Libre</h2>
              <p>Elige tu nivel de dificultad</p>
              <div className="level-buttons">
                {Object.entries(GAME_LEVELS).map(([key, config]) => (
                  <button key={key} className="level-button" onClick={() => onStartGame(key)}>
                    <div className="level-icon">
                      {key === "easy" && "🟢"}
                      {key === "medium" && "🟡"}
                      {key === "hard" && "🔴"}
                    </div>
                    <span className="level-name">{config.name}</span>
                    {/* <span className="level-size">
                      {config.rows}×{config.cols} ver medidas
                    </span> */}
                    <span className="level-pairs">{config.pairs} pares</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mode-divider">
              <span>O</span>
            </div>

            <div className="mode-section">
              <h2>🚀 Modo Progresivo</h2>
              <p>Avanza automáticamente de nivel</p>
              <button className="progressive-button" onClick={onStartProgressive}>
                <div className="progressive-icon">⭐</div>
                <span>Comenzar Desafío</span>
                <small>Fácil → Medio → Difícil</small>
              </button>
            </div>
          </div>

          <div className="game-features">
            <div className="feature">
              <span className="feature-icon">⏱️</span>
              <span>Cronómetro</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⭐</span>
              <span>Sistema de puntuación</span>
            </div>
            <div className="feature">
              <span className="feature-icon">📱</span>
              <span>Diseño responsivo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import { Star, RotateCcw, Home, ArrowRight } from "lucide-react"
import { formatTime } from "../utils/game-utils"
import "./GameComplete.css"

export function GameComplete({
  isOpen,
  attempts,
  stars,
  seconds,
  currentLevel,
  isProgressive,
  hasNextLevel,
  onRestart,
  onNextLevel,
  onBackToMenu,
}) {
  if (!isOpen) return null

  return (
    <div className="game-complete-overlay">
      <div className="game-complete-modal">
        <div className="celebration">🎉</div>
        <h2>¡Felicitaciones!</h2>
        <p>¡Has encontrado todos los pares!</p>

        <div className="completion-stats">
          <div className="stat-card">
            <span className="stat-icon">🎯</span>
            <span className="stat-label">Intentos</span>
            <span className="stat-value">{attempts}</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon">⏱️</span>
            <span className="stat-label">Tiempo</span>
            <span className="stat-value">{formatTime(seconds)}</span>
          </div>

          <div className="stat-card">
            <span className="stat-icon">⭐</span>
            <span className="stat-label">Puntuación</span>
            <div className="stars">
              {Array.from({ length: 3 }, (_, i) => (
                <Star
                  key={i}
                  className={`star ${i < stars ? "filled" : "empty"}`}
                  fill={i < stars ? "#fbed60" : "none"}
                  color={i < stars ? "#fbed60" : "#ddd"}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="action-buttons">
          {isProgressive && hasNextLevel && (
            <button className="next-level-button" onClick={onNextLevel}>
              <ArrowRight />
              Siguiente Nivel
            </button>
          )}

          <button className="restart-button" onClick={onRestart}>
            <RotateCcw />
            Jugar de Nuevo
          </button>

          <button className="menu-button" onClick={onBackToMenu}>
            <Home />
            Menú Principal
          </button>
        </div>
      </div>
    </div>
  )
}

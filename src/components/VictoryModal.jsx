"use client"

import { Star, RotateCcw } from "lucide-react"
import { formatTime } from "../utils/game-utils"
import "./VictoryModal.css"

export function VictoryModal({ isOpen, attempts, stars, seconds, onRestart }) {
  if (!isOpen) return null

  return (
    <div className="victory-modal-overlay">
      <div className="victory-modal">
        <h2>¡Felicitaciones!</h2>
        <p>¡Has encontrado todos los pares!</p>

        <div className="victory-stats">
          <div className="victory-stat">
            <span>Intentos:</span>
            <span>{attempts}</span>
          </div>

          <div className="victory-stat">
            <span>Tiempo:</span>
            <span>{formatTime(seconds)}</span>
          </div>

          <div className="victory-stat">
            <span>Puntuación:</span>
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

        <button className="restart-button" onClick={onRestart}>
          <RotateCcw />
          Jugar de nuevo
        </button>
      </div>
    </div>
  )
}

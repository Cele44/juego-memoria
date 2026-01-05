"use client"

import { Star, RotateCcw, Clock } from "lucide-react"
import { formatTime } from "../utils/game-utils"
import "./GameStats.css"

export function GameStats({ attempts, stars, seconds, onReset }) {
  return (
    <div className="game-stats">
      <div className="stat-item">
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

      <div className="stat-item">
        <p className="stat-label">Intentos</p>
        <p className="stat-value">{attempts}</p>
      </div>

      <div className="stat-item">
        <Clock className="stat-icon" />
        <p className="stat-value">{formatTime(seconds)}</p>
      </div>

      <div className="stat-item">
        <button className="reset-button" onClick={onReset} aria-label="Reiniciar juego">
          <RotateCcw />
        </button>
      </div>
    </div>
  )
}

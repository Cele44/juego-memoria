"use client"

import { GAME_LEVELS } from "../utils/game-utils"
import "./LevelSelector.css"

export function LevelSelector({ currentLevel, onLevelChange, disabled }) {
  return (
    <div className="level-selector">
      <h3>Selecciona el nivel:</h3>
      <div className="level-buttons">
        {Object.entries(GAME_LEVELS).map(([key, config]) => (
          <button
            key={key}
            className={`level-button ${currentLevel === key ? "active" : ""}`}
            onClick={() => onLevelChange(key)}
            disabled={disabled}
          >
            <span className="level-name">{config.name}</span>
            <span className="level-size">
              {config.rows}×{config.cols}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

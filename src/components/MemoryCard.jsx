"use client"

import "./MemoryCard.css"

export function MemoryCard({ card, onFlip }) {
  const handleClick = () => {
    onFlip(card.id)
  }

  return (
    <div className="memory-card-container">
      <div
        className={`memory-card ${card.isFlipped || card.isMatched ? "flipped" : ""} ${card.isMatched ? "matched" : ""}`}
        onClick={handleClick}
      >
        <div className="card-front">
          <div className="card-pattern"></div>
        </div>
        <div className="card-back">
          <img src={`/images/${card.type}.png`} alt={`Card ${card.type}`} className="card-image" />
        </div>
      </div>
    </div>
  )
}

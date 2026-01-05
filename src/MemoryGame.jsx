"use client"

import { useState } from "react"
import { useMemoryGame } from "./hooks/useMemoryGame"
import { MemoryCard } from "./components/MemoryCard"
import { GameStats } from "./components/GameStats"
import { GameComplete } from "./components/GameComplete"
import { MainMenu } from "./components/MainMenu"
import { GAME_LEVELS } from "./utils/game-utils"
import "./MemoryGame.css"

export default function MemoryGame() {
  const [gameState, setGameState] = useState("menu") // "menu", "playing"
  const [currentLevel, setCurrentLevel] = useState("easy")
  const [isProgressive, setIsProgressive] = useState(false)

  const { cards, attempts, matches, gameStarted, gameWon, seconds, stars, flipCard, resetGame } =
    useMemoryGame(currentLevel)

  // Manejar inicio de juego libre
  const handleStartGame = (level) => {
    setCurrentLevel(level)
    setIsProgressive(false)
    setGameState("playing")
  }

  // Manejar inicio de modo progresivo
  const handleStartProgressive = () => {
    setCurrentLevel("easy")
    setIsProgressive(true)
    setGameState("playing")
  }

  // Volver al menú principal
  const handleBackToMenu = () => {
    setGameState("menu")
    resetGame()
  }

  // Reiniciar juego actual
  const handleRestart = () => {
    resetGame()
  }

  // Avanzar al siguiente nivel (modo progresivo)
  const handleNextLevel = () => {
    const levels = ["easy", "medium", "hard"]
    const currentIndex = levels.indexOf(currentLevel)
    if (currentIndex < levels.length - 1) {
      setCurrentLevel(levels[currentIndex + 1])
    } else {
      // Completó todos los niveles
      setGameState("menu")
    }
  }

  // Verificar si hay siguiente nivel
  const hasNextLevel = () => {
    const levels = ["easy", "medium", "hard"]
    const currentIndex = levels.indexOf(currentLevel)
    return currentIndex < levels.length - 1
  }

  // Mostrar menú principal
  if (gameState === "menu") {
    return <MainMenu onStartGame={handleStartGame} onStartProgressive={handleStartProgressive} />
  }

  // Mostrar juego
  const { rows, cols } = GAME_LEVELS[currentLevel]

  return (
    <div className="memory-game">
      <header className="game-header">
        <div className="header-content">
          <button className="back-button" onClick={handleBackToMenu}>
            ← Menú
          </button>
          <h1>
            {isProgressive ? "🚀 Modo Progresivo" : "🎯 Modo Libre"} - {GAME_LEVELS[currentLevel].name}
          </h1>
          <div className="level-indicator">
            Nivel {currentLevel === "easy" ? "1" : currentLevel === "medium" ? "2" : "3"}
          </div>
        </div>
      </header>

      <main className="game-main">
        <GameStats attempts={attempts} stars={stars} seconds={seconds} onReset={handleRestart} />

        <div
          className="game-board"
          style={{
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
          }}
        >
          {cards.map((card) => (
            <MemoryCard key={card.id} card={card} onFlip={flipCard} />
          ))}
        </div>
      </main>

      <GameComplete
        isOpen={gameWon}
        attempts={attempts}
        stars={stars}
        seconds={seconds}
        currentLevel={currentLevel}
        isProgressive={isProgressive}
        hasNextLevel={hasNextLevel()}
        onRestart={handleRestart}
        onNextLevel={handleNextLevel}
        onBackToMenu={handleBackToMenu}
      />
    </div>
  )
}

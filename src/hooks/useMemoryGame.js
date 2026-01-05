"use client"

import { useState, useEffect, useCallback } from "react"
import { generateCards, GAME_LEVELS } from "../utils/game-utils"

export function useMemoryGame(level) {
  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [attempts, setAttempts] = useState(0)
  const [matches, setMatches] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [seconds, setSeconds] = useState(0)

  // Inicializar cartas
  useEffect(() => {
    resetGame()
  }, [level])

  // Cronómetro
  useEffect(() => {
    let interval
    if (gameStarted && !gameWon) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [gameStarted, gameWon])

  // Verificar victoria
  useEffect(() => {
    const totalPairs = GAME_LEVELS[level].pairs
    if (matches === totalPairs && matches > 0) {
      setGameWon(true)
      setGameStarted(false)
    }
  }, [matches, level])

  const resetGame = useCallback(() => {
    setCards(generateCards(level))
    setFlippedCards([])
    setAttempts(0)
    setMatches(0)
    setGameStarted(false)
    setGameWon(false)
    setSeconds(0)
  }, [level])

  const flipCard = useCallback(
    (cardId) => {
      if (!gameStarted) {
        setGameStarted(true)
      }

      if (flippedCards.length === 2) return

      const card = cards.find((c) => c.id === cardId)
      if (!card || card.isFlipped || card.isMatched) return

      const newFlippedCards = [...flippedCards, cardId]
      setFlippedCards(newFlippedCards)

      setCards((prev) => prev.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c)))

      if (newFlippedCards.length === 2) {
        setAttempts((prev) => prev + 1)

        const [firstId, secondId] = newFlippedCards
        const firstCard = cards.find((c) => c.id === firstId)
        const secondCard = cards.find((c) => c.id === secondId)

        if (firstCard?.type === secondCard?.type) {
          // Match encontrado
          setTimeout(() => {
            setCards((prev) => prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c)))
            setMatches((prev) => prev + 1)
            setFlippedCards([])
          }, 500)
        } else {
          // No hay match
          setTimeout(() => {
            setCards((prev) =>
              prev.map((c) => (c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c)),
            )
            setFlippedCards([])
          }, 1000)
        }
      }
    },
    [cards, flippedCards, gameStarted],
  )

  const getStars = () => {
    if (attempts <= 12) return 3
    if (attempts <= 20) return 2
    if (attempts <= 30) return 1
    return 0
  }

  return {
    cards,
    attempts,
    matches,
    gameStarted,
    gameWon,
    seconds,
    stars: getStars(),
    flipCard,
    resetGame,
  }
}

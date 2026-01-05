// Función para barajar el array de cartas
export function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Función para formatear el tiempo
export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}

// Configuración de niveles
export const GAME_LEVELS = {
  easy: { rows: 3, cols: 4, pairs: 6, name: "Fácil" },
  medium: { rows: 4, cols: 4, pairs: 8, name: "Medio" },
  hard: { rows: 4, cols: 5, pairs: 10, name: "Difícil" },
}

// Generar cartas para el nivel seleccionado
export function generateCards(level) {
  const { pairs } = GAME_LEVELS[level]
  const cardTypes = Array.from({ length: pairs }, (_, i) => String.fromCharCode(65 + i)) // A, B, C, etc.
  const cards = [...cardTypes, ...cardTypes] // Duplicar para crear pares
  return shuffleArray(cards).map((type, index) => ({
    id: index,
    type,
    isFlipped: false,
    isMatched: false,
  }))
}

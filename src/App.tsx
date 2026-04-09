import { useCallback, useEffect, useState } from "react"
import {HangmanDrawing} from "./HangmanDrawing"
import HangmanWord from "./HangmanWord"
import Keyboard from "./Keyboard"

const words = [
  "react","javascript","coding","developer","program","computer","science",
  "keyboard","internet","function","variable","object","array"
]

function getWord() {
  return words[Math.floor(Math.random() * words.length)]
}

export default function App() {
  const [wordToGuess, setWordToGuess] = useState(getWord)
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])

  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  )

  const isLoser = incorrectLetters.length >= 6
  const isWinner = wordToGuess
    .split("")
    .every(letter => guessedLetters.includes(letter))

  const addGuessedLetter = useCallback((letter: string) => {
    if (guessedLetters.includes(letter) || isLoser || isWinner) return
    setGuessedLetters(current => [...current, letter])
  }, [guessedLetters, isLoser, isWinner])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (!key.match(/^[a-z]$/)) return
      e.preventDefault()
      addGuessedLetter(key)
    }

    document.addEventListener("keypress", handler)
    return () => document.removeEventListener("keypress", handler)
  }, [addGuessedLetter])

  const restart = () => {
    setWordToGuess(getWord())
    setGuessedLetters([])
  }

  return (
    <div style={{
      maxWidth: "900px",
      width: "100%",
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      padding: "1rem",
      alignItems: "center",
    }}>
      <h1>Hangman Game 🎮</h1>

      <div style={{ fontSize: "2rem", textAlign: "center" }}>
        {isWinner && "You Win! 🎉"}
        {isLoser && "You Lose 😢"}
      </div>

      <HangmanDrawing numberOfGuesses={incorrectLetters.length} />

      <HangmanWord
        reveal={isLoser}
        guessedLetters={guessedLetters}
        wordToGuess={wordToGuess}
      />

      <div style={{ alignSelf: "stretch" }}>
        <Keyboard
          disabled={isWinner || isLoser}
          activeLetters={guessedLetters.filter(letter =>
            wordToGuess.includes(letter)
          )}
          inactiveLetters={incorrectLetters}
          addGuessedLetter={addGuessedLetter}
        />
      </div>

      <button onClick={restart} style={{
        padding: "0.6rem 1.2rem",
        fontSize: "1rem",
        cursor: "pointer"
      }}>
        Restart 🔄
      </button>
    </div>
  )
}
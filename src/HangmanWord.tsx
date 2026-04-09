type HangmanWordProps = {
  guessedLetters: string[]
  wordToGuess: string
  reveal?: boolean
}

export default function HangmanWord({
  guessedLetters,
  wordToGuess,
  reveal = false,
}: HangmanWordProps) {
  return (
    <div style={{
      display: "flex",
      gap: ".25em",
      fontSize: "clamp(2rem, 8vw, 6rem)",
      fontWeight: "bold",
      textTransform: "uppercase",
      fontFamily: "monospace",
      flexWrap: "wrap",
      justifyContent: "center",
    }}>
      {wordToGuess.split("").map((letter, index) => (
        <span key={index} style={{ borderBottom: ".1em solid black" }}>
          <span style={{
            visibility:
              guessedLetters.includes(letter) || reveal
                ? "visible"
                : "hidden",
            color:
              !guessedLetters.includes(letter) && reveal
                ? "red"
                : "black",
          }}>
            {letter}
          </span>
        </span>
      ))}
    </div>
  )
}
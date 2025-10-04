import { useState, useEffect } from "react"

export function useTypingEffect(
  phrases,
  typingSpeed = 100,
  pauseDuration = 2000
) {
  const [text, setText] = useState("")
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex]

    const timeout = setTimeout(
      () => {
        if (isDeleting) {
          setText(currentPhrase.substring(0, charIndex - 1))
          setCharIndex(charIndex - 1)

          if (charIndex === 0) {
            setIsDeleting(false)
            setPhraseIndex(prev => (prev + 1) % phrases.length)
          }
        } else {
          setText(currentPhrase.substring(0, charIndex + 1))
          setCharIndex(charIndex + 1)

          if (charIndex === currentPhrase.length) {
            setTimeout(() => setIsDeleting(true), pauseDuration)
          }
        }
      },
      isDeleting ? typingSpeed / 2 : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, phraseIndex, phrases, typingSpeed, pauseDuration])

  return text
}

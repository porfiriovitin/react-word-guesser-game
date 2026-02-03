import styles from "./app.module.css";
import { useEffect, useState } from "react";
import { WORDS } from "./utils/words";
import type { Challenge } from "./utils/words"; // type-only import

import { Header } from "./components/Header";
import { Letter } from "./components/Letter";
import { Tip } from "./components/Tip";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { LettersUsed } from "./components/LettersUsed";
import type { LettersUsedProps } from "./components/LettersUsed";

function App() {
  const [letter, setLetter] = useState("");
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [lettersUsed, setLetterUsed] = useState<LettersUsedProps[]>([]);
  const [score, setScore] = useState(0);

  const attemptsMargin = 3;

  function handleRestartGame() {
    const isConfirmed = window.confirm("Você tem certeza?")

    if(isConfirmed){
      startGame()
    }
  }

  function startGame() {
    const index = Math.floor(Math.random() * WORDS.length);
    const randomWord = WORDS[index];
    setChallenge(randomWord);

    setScore(0);
    setLetter("");
    setLetterUsed([]);
  }

  function handleConfirm() {
    if (!challenge) {
      return;
    }

    if (!letter.trim()) {
      return alert("Digite uma letra!");
    }

    if (Number(letter.trim())) {
      return alert("O valor digitado não é uma letra!");
    }

    const value = letter.toUpperCase();

    const exists = lettersUsed.find(
      (used) => used.value.toUpperCase() == value,
    );

    if (exists) {
      return alert("Você já utilizou a letra " + value);
    }

    const hits = challenge.word
      .toUpperCase()
      .split("")
      .filter((char) => char === value).length;
    const correct = hits > 0;
    const currentScore = score + hits;
    setScore(currentScore);

    setLetterUsed((prevState) => [
      ...prevState,
      { value, correct: correct ? true : false },
    ]);
    setLetter("");
  }

  function endGame(message:string){
    alert(message)
    startGame()
  }

  useEffect(() => {
    startGame();
  }, []);

  useEffect(() => {
    if (!challenge) {
      return;
    }

    setTimeout(() => {
      if (score == challenge.word.length) {
          return endGame("Parabéns, você descobriu a palavra")
      }
      
      const attemptLimit = challenge.word.split("").length + attemptsMargin

      if(lettersUsed.length == attemptLimit){
        return endGame("Que pena, você usou todas as tentativas!")
      }

    }, 200);
  }, [score, lettersUsed.length]);

  if (!challenge) {
    return;
  }

  return (
    <div className={styles.container}>
      <main>
        <Header
          current={lettersUsed.length}
          max={challenge.word.length + attemptsMargin}
          onRestart={handleRestartGame}
        />

        <Tip tip={challenge?.tip ?? null} />

        <div className={styles.word}>
          {challenge.word.split("").map((char, index) => {
            const wasGuessed = lettersUsed.some(
              (used) =>
                used.value.toUpperCase() === char.toUpperCase() && used.correct,
            );
            return <Letter key={index} value={wasGuessed ? char : ""} />;
          })}
        </div>

        <h4>Palpite</h4>

        <div className={styles.guess}>
          <Input
            autoFocus
            maxLength={1}
            placeholder="?"
            value={letter}
            onChange={(e) => {
              setLetter(e.target.value);
            }}
          />
          <Button title="Confirmar" onClick={handleConfirm} />
        </div>

        <LettersUsed data={lettersUsed} />
      </main>
    </div>
  );
}

export { App };

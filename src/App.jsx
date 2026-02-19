import { useState, useEffect } from "react";
import "./App.css";

const questions = [
  { image: "/email1.jpg", correct: "legit" },
  { image: "/email2.jpg", correct: "legit" },
  { image: "/email3.jpg", correct: "legit" },
  { image: "/email4.jpg", correct: "phishing" },
  { image: "/email5.jpg", correct: "phishing" },
  { image: "/email6.jpg", correct: "phishing" },
  { image: "/email7.jpg", correct: "phishing" },
  { image: "/email8.jpg", correct: "legit" },
  { image: "/email9.jpg", correct: "phishing" },
  { image: "/email10.jpg", correct: "phishing" },
];

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [showZoom, setShowZoom] = useState(false);
  const current = questions[index];

  useEffect(() => {
  if (!gameStarted) return;

  if (time === 0) {
    setIndex(prev => prev + 1);
    setTime(30);
    return;
  }

  const timer = setInterval(() => {
    setTime(prev => prev - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [time, gameStarted]);

  const nextQuestion = () => {
    setIndex((prev) => prev + 1);
    setTime(30);
  };

  const handleAnswer = (choice) => {
    if (choice === questions[index].correct) {
      setScore((prev) => prev + 1);
    }
    nextQuestion();
  };
if (!gameStarted) {
  return (
    <div className="app-bg">
      <div className="intro-card">
        <h1 className="intro-title">Phishing Detection Challenge</h1>

        <p className="intro-text">
          This game tests your ability to identify phishing emails.
        </p>

        <p className="intro-text">
          You will see an email screenshot on each question.
          Your task is to decide whether the email is:
        </p>

        <ul className="intro-list">
          <li>• A Phishing Email</li>
          <li>• A Legitimate Email</li>
        </ul>

        <p className="intro-text">
          You have 30 seconds to answer each question.
          The game contains 10 questions.
        </p>

        <button
          className="start-btn"
          onClick={() => {setGameStarted(true);
          setTime(30);
          setIndex(0);
          setScore(0);
  }}
        >
          Start Game
        </button>
      </div>
    </div>
  );
}
  if (index >= questions.length) {
    return (
      <div className="app-bg">
        <div className="game-over-card">
          <h1 className="game-over-title">Game Over</h1>
          <p className="game-over-score">
            You scored <strong>{score}</strong> / {questions.length}
          </p>
          {score > 5 ? (
            <p className="game-over-emoji">🎉😄🏆 
            Great job! You know your emails!</p>
          ) : (
            <p className="game-over-try">👍 You tried 🙂</p>
          )}
          {/* Return to Questionnaire */}
          <button
          className="return-to-questionnaire-btn"
          onClick={() => {
            const formLink =
              "https://forms.office.com/Pages/ResponsePage.aspx?id=U7fLnrmoG0-yBpcWknmKZyZ-lBvuXEhBnFrHJAF8_7hUREtITkw1RFlEQ083TVBIOTlIM1VTTDRVNy4u&r95fd88336da448eeaf59223794d15222=";
            
              window.location.href = formLink + score;
          }}
          >
            Return to Questionnaire
          </button>

          {/*Play Again Button */}

          <button
            onClick={() => window.location.reload()}
            className="play-again-btn"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-bg">
      <div className="game-card">
        <div>
        <div className="top-bar">
  <h1 className="game-title">Phishing Detection Challenge</h1>

  <div className="timer-box">
    <div className="time-label">Time Left: {time}s</div>
  </div>

  <div className="question-count">
    Question {index + 1} / {questions.length}
  </div>
</div>

          <div
            className="image-box"
            
          >
            <img
              src={current.image}
              alt="Email"
              className="email-image"
            />
          </div>
        </div>

        <div className="buttons">
          <button
            onClick={() => handleAnswer("phishing")}
            className="btn phishing"
          >
            Phishing
          </button>
          <button
            onClick={() => handleAnswer("legit")}
            className="btn legit"
          >
            Legitimate
          </button>
        </div>
      </div>


    </div>
  );
}

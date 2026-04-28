// Quiz questions stored as an array of objects
const questions = [
  {
    question: "What does React useState help manage?",
    answers: ["Page title only", "Component state", "Internet speed", "CSS files"],
    correct: "Component state"
  },
  {
    question: "Which attribute stores custom data in HTML?",
    answers: ["src", "href", "data-*", "alt"],
    correct: "data-*"
  },
  {
    question: "Which event runs when a user clicks a button?",
    answers: ["onClick", "onLoadOnly", "onStyle", "onPage"],
    correct: "onClick"
  },
  {
    question: "Which CSS property can create smooth visual changes?",
    answers: ["transition", "folder", "database", "console"],
    correct: "transition"
  },
  {
    question: "What does conditional rendering do?",
    answers: ["Deletes HTML", "Shows UI based on logic", "Changes Wi-Fi", "Closes the browser"],
    correct: "Shows UI based on logic"
  }
];

// App component — tracks score, question number, and feedback using React state
function App() {
  const [score, setScore] = React.useState(0);
  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [feedback, setFeedback] = React.useState("");
  const [incorrect, setIncorrect] = React.useState(false);

  const targetScore = 5;
  const questionData = questions[currentQuestion];

  // Handles answer clicks and updates state so React re-renders the interface
  function handleAnswer(selectedAnswer) {
    if (selectedAnswer === questionData.correct) {
      setScore(score + 1);
      setFeedback("Correct answer! Great job.");
      setIncorrect(false);
    } else {
      setFeedback("Incorrect answer. Try the next one.");
      setIncorrect(true);
    }

    setCurrentQuestion((currentQuestion + 1) % questions.length);
  }

  // Resets the game back to the beginning
  function restartQuiz() {
    setScore(0);
    setCurrentQuestion(0);
    setFeedback("");
    setIncorrect(false);
  }

  // Conditional rendering using ternary operator
  return score >= targetScore ? (
    <div className="win-card fade-in">
      <h2>You won!</h2>
      <p>Your score reached {targetScore} points.</p>
      <button className="primary-btn" onClick={restartQuiz}>
        Play Again
      </button>
    </div>
  ) : (
    <div className={incorrect ? "quiz-card incorrect fade-in" : "quiz-card fade-in"}>
      <div className="score-box">Score: {score}</div>

      <h2>{questionData.question}</h2>

      {questionData.answers.map((answer) => (
        <button
          key={answer}
          className="answer-btn"
          data-answer={answer}
          onClick={() => handleAnswer(answer)}
        >
          {answer}
        </button>
      ))}

      <p className="feedback">
        {feedback ? feedback : "Choose an answer to begin."}
      </p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("react-root"));
root.render(<App />);

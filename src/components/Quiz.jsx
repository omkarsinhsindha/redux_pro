import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuiz, nextQuestion, addScore, resetQuiz } from "../redux/quizSlice";

export default function Quiz() {
  const dispatch = useDispatch();
  const { questions, current, score } = useSelector((state) => state.quiz);

  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    dispatch(fetchQuiz());
  }, []);

  if (questions.length === 0) {
    return <h2>Loading...</h2>;
  }

  if (current === questions.length) {
    return (
      <div className="result fade">
        <h2>Final Score</h2>
        <h1>{score}</h1>
        <button onClick={() => dispatch(resetQuiz())}>Restart</button>
      </div>
    );
  }

  const q = questions[current];
  const progress = (current / questions.length) * 100;

  const handleClick = (i) => {
    setSelected(i);
    setShowAnswer(true);

    if (i === q.correctOptionIndex) {
      dispatch(addScore());
    }
  };

  const handleNext = () => {
    setSelected(null);
    setShowAnswer(false);
    dispatch(nextQuestion());
  };

  return (
    <div className="quiz fade">

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <h3>{q.question}</h3>

      <div className="options">
        {q.options.map((opt, i) => {
          let className = "option";

          if (showAnswer) {
            if (i === q.correctOptionIndex) className += " correct";
            else if (i === selected) className += " wrong";
          }

          return (
            <button
              key={i}
              className={className}
              onClick={() => handleClick(i)}
              disabled={showAnswer}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {showAnswer && (
        <button className="nextBtn" onClick={handleNext}>
          Next
        </button>
      )}

      <p>
        Question {current + 1} / {questions.length}
      </p>
    </div>
  );
}
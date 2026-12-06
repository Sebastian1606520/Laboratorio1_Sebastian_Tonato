import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Panel from "./components/Panel";
import RegisterForm from "./components/RegisterForm";
import QuestionCard from "./components/QuestionCard";
import ChoiceOption from "./components/ChoiceOption";
import TextAnswer from "./components/TextAnswer";
import AdminQuestionForm from "./components/AdminQuestionForm";
import questions from "./data/questions";

// Ajuste de maquetacion y estructura principal de la encuesta
const App = () => {

  const [answers, setAnswers] = useState({});

  const handleAnswer = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleClearAnswers = () => {
    setAnswers({});
  };

  const answeredCount = Object.values(answers).filter(
    (answer) => answer.trim() !== ""
  ).length;

  return (
    <>
      <main>
        <Header answeredCount={answeredCount}/>

        <Panel id="register" title="Registro">
          <RegisterForm />
        </Panel>

        <Panel id="survey" title="Preguntas">
          <button type="button" onClick={handleClearAnswers}>
            Borrar mis respuestas
          </button>

          <QuestionCard question={questions[0]} number={1} total={questions.length}>
            <ChoiceOption questionId={questions[0].id} option={questions[0].options[0]} onAnswer={handleAnswer}
            checked={answers[questions[0].id] === questions[0].options[0].value} />
            <ChoiceOption questionId={questions[0].id} option={questions[0].options[1]} onAnswer={handleAnswer}
            checked={answers[questions[0].id] === questions[0].options[1].value} />
            <ChoiceOption questionId={questions[0].id} option={questions[0].options[2]} onAnswer={handleAnswer}
            checked={answers[questions[0].id] === questions[0].options[2].value} />
          </QuestionCard>

          <QuestionCard question={questions[1]} number={2} total={questions.length}>
            <ChoiceOption questionId={questions[1].id} option={questions[1].options[0]} onAnswer={handleAnswer}
            checked={answers[questions[1].id] === questions[1].options[0].value} />
            <ChoiceOption questionId={questions[1].id} option={questions[1].options[1]} onAnswer={handleAnswer}
            checked={answers[questions[1].id] === questions[1].options[1].value} />
            <ChoiceOption questionId={questions[1].id} option={questions[1].options[2]} onAnswer={handleAnswer}
            checked={answers[questions[1].id] === questions[1].options[2].value} />
          </QuestionCard>

          <QuestionCard question={questions[2]} number={3} total={questions.length}>
            <TextAnswer questionId={questions[2].id} onAnswer={handleAnswer} 
            value={answers[questions[2].id] || ""} />
          </QuestionCard>
        </Panel>

        <Panel id="admin" title="Administración de preguntas">
          <AdminQuestionForm />
        </Panel>

        <Footer />
      </main>
    </>
  );
};

export default App;
// Ajuste de margen y estructura principal

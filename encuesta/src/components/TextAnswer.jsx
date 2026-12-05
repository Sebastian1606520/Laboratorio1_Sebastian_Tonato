const TextAnswer = ({ questionId }) => {

  const handleChange = (event) => {
    console.log(
      `Pregunta ${questionId}: ${event.target.value}`
    );
  };

  return (
    <div>
      <label htmlFor={`q${questionId}-text`}>Tu respuesta</label>
      <textarea
        id={`q${questionId}-text`}
        name={`question-${questionId}`}
        rows="3"
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer; 
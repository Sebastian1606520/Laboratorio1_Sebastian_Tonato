const TextAnswer = ({ questionId }) => (
  <div>
    <label htmlFor={`q${questionId}-text`}>Tu respuesta</label>
    <textarea
      id={`q${questionId}-text`}
      name={`question-${questionId}`}
      rows="3"
    />
  </div>
);

export default TextAnswer; 
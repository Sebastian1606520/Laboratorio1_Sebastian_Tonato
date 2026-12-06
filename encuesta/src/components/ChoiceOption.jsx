const ChoiceOption = ({ questionId, option, onAnswer, checked }) => {
  
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return(
  <div>
    <input
      type="radio" id={`q${questionId}-opt-${option.value}`} name={`question-${questionId}`} value={option.value} onChange={handleChange}
      checked={checked}
    />
    <label htmlFor={`q${questionId}-opt-${option.value}`}>
      {option.label}
    </label>
  </div>
  );
};

export default ChoiceOption;
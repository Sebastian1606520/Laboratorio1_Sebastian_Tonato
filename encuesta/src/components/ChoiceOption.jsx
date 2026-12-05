const ChoiceOption = ({ questionId, option }) => {
  
  const handleChange = (event) => {
    console.log(
      `Pregunta ${questionId}: ${event.target.value}`
    );
  };

  return(
  <div>
    <input
      type="radio" id={`q${questionId}-opt-${option.value}`} value={option.value} onChange={handleChange}
    />
    <label htmlFor={`q${questionId}-opt-${option.value}`}>
      {option.label}
    </label>
  </div>
  );
};

export default ChoiceOption;
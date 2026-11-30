const ChoiceOption = ({ questionId, option }) => (
  <div>
    <input
      type="radio"
      id={`q${questionId}-opt-${option.value}`}
      value={option.value}
    />
    <label htmlFor={`q${questionId}-opt-${option.value}`}>
      {option.label}
    </label>
  </div>
);

export default ChoiceOption;
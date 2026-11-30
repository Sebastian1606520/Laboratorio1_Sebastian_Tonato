const AdminQuestionForm = () => (
  <form className="admin-form">
    <div>
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input type="text" id="admin-text" name="text" />
    </div>

    <div>
      <label htmlFor="admin-type">Tipo de pregunta</label>
      <select id="admin-type" name="type">
        <option value="single">Selección única</option>
        <option value="text">Texto libre</option>
      </select>
    </div>

    <div>
      <label htmlFor="admin-options">Opciones (una por línea)</label>
      <textarea id="admin-options" name="options" rows="4" />
    </div>

    <div>
      <label htmlFor="admin-required">
        <input type="checkbox" id="admin-required" name="required" />
        Obligatoria
      </label>
    </div>

    <button type="submit">Agregar pregunta</button>
  </form>
);

export default AdminQuestionForm;
const Header = ({ answeredCount }) => (
    <header>
        <h1>Encuesta de la clase</h1>
        <p aria-live="polite">
            Respondiste {answeredCount} de 3 preguntas
        </p>
    </header>

);

export default Header;
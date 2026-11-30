# Laboratorio 1 - La Encuesta con Componentes, Props y Children

## Descripción
Proyecto desarrollado para la asignatura Programación Integrativa de Componentes Web (ESPE), correspondiente a la Unidad 2 (React). Consiste en la implementación modular de la interfaz de la encuesta dividida en 3 pantallas (Registro, Preguntas y Administración) utilizando React con Vite.

## Requisitos y Ejecución Local
- **Entorno:** Node.js 22 LTS o superior
- **Gestor de paquetes:** npm

### Pasos para ejecutar:
1. Clonar el repositorio:
   git clone https://github.com/Sebastian1606520/encuesta.git

2. Entrar a la carpeta del proyecto:
   cd encuesta

3. Instalar dependencias:
   npm install

4. Iniciar el servidor de desarrollo:
   npm run dev

## Estructura del Proyecto
src/
├── components/
│   ├── AdminQuestionForm.jsx
│   ├── ChoiceOption.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Panel.jsx
│   ├── QuestionCard.jsx
│   ├── RegisterForm.jsx
│   └── TextAnswer.jsx
├── data/
│   └── questions.js
├── App.jsx
├── main.jsx
└── index.css

## Declaración de uso de IA
Para este laboratorio se utilizó la asistencia de Gemini como herramienta de consulta puntual en los siguientes aspectos:

- **Qué se solicitó a la IA:**
  - Explicación sobre cuándo un componente requiere la prop `children` y cuándo debe ser un contenedor cerrado sin `children`.
  - Validación del uso de atributos ARIA y vinculación de etiquetas (`htmlFor`, `aria-describedby`, `fieldset` y `legend`).
  - Verificación de la lista de verificación final frente a los criterios de la rúbrica de evaluación.

- **Qué se adaptó/cambió a partir de la respuesta:**
  - Ajuste en la estructura del componente `Panel` y de `QuestionCard` para recibir correctamente sus elementos internos a través de `children`.
  - Corrección de la asociación entre `label` e `input` asegurando identificadores dinámicos únicos para la pestaña Accessibility de DevTools.
  - Organización final del archivo `README.md` y comandos de despliegue en GitHub respetando las restricciones de entrega.


  
# Laboratorio 1 - La Encuesta con Componentes, Props y Children

## Descripción

Proyecto desarrollado para la asignatura Programación Integrativa de Componentes Web (ESPE), correspondiente a la Unidad 2 (React). Consiste en la implementación modular de la interfaz de la encuesta dividida en 3 pantallas (Registro, Preguntas y Administración) utilizando React con Vite.

## Requisitos y Ejecución Local

- **Entorno:** Node.js 22 LTS o superior
- **Gestor de paquetes:** npm

### Pasos para ejecutar:

1. Clonar el repositorio: git clone https://github.com/Sebastian1606520/encuesta.git
2. Entrar a la carpeta del proyecto: cd encuesta
3. Instalar dependencias: npm install
4. Iniciar el servidor de desarrollo: npm run dev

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

---

# Laboratorio 2 - La Encuesta con Eventos y Estado

## Descripción

Continuación del proyecto anterior para la asignatura Programación Integrativa de Componentes Web (ESPE), correspondiente a la Unidad 2 (React). En este laboratorio se incorporaron eventos y manejo de estado para permitir la interacción con las preguntas de la encuesta utilizando React.

## Requisitos y Ejecución Local

- **Entorno:** Node.js 22 LTS o superior
- **Gestor de paquetes:** npm

### Pasos para ejecutar:

1. Clonar el repositorio: https://github.com/Sebastian1606520/encuesta.git
2. Entrar a la carpeta del proyecto: cd encuesta
3. Instalar dependencias: npm install
4. Iniciar el servidor de desarrollo: npm run dev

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

## Funcionalidades implementadas

- Manejo de eventos `onChange` en las opciones de respuesta y el campo de texto.
- Manejo del evento `onClick` para el botón de borrar respuestas.
- Uso de `useState` para almacenar las respuestas de la encuesta.
- Centralización del estado de las respuestas en el componente `App`.
- Comunicación entre componentes mediante props y funciones.
- Cálculo del progreso como dato derivado de las respuestas.
- Uso de `useId` en el componente `Panel` para generar identificadores únicos.
- Comprobación del árbol de componentes y del estado mediante React Developer Tools.

## Consideraciones

- Un solo dueño para cada dato: el estado de las respuestas se mantiene en el componente padre común (`App`).
- El progreso es un dato derivado: se calcula a partir de `answers` en cada render, sin guardarse en otro `useState`.
- Las rutas, `/admin` funcional, listas con `map` y despliegue se agregarán cuando correspondan según el avance de los contenidos de la asignatura.

## Declaración de uso de IA

Para este laboratorio se utilizó la asistencia de IA como herramienta de consulta puntual en los siguientes aspectos:

- **Qué se solicitó a la IA:**
  - Identificación y corrección de errores puntuales de sintaxis.
  - Orientación para comprender mensajes de error durante la ejecución del proyecto.

- **Qué se adaptó/cambió a partir de la respuesta:**
  - Corrección de errores de sintaxis identificados durante la implementación.
  - Ajustes puntuales para permitir la correcta ejecución del proyecto.
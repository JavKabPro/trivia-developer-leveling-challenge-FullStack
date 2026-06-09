# Trivia Developer

Juego de trivia enfocado en lógica de programación y desarrollo de software, creado como parte de un reto de nivelación para formación Full Stack.

El objetivo es responder correctamente una serie de preguntas técnicas antes de que termine el tiempo, acumulando la mayor cantidad de puntos posible mientras se utilizan estratégicamente las ayudas disponibles.

## Características
### Mecánica de Juego

Hasta 30 preguntas aleatorias sin repeticiones.
Temporizador global de 3 minutos.
Preguntas orientadas a lógica de programación.
Opciones de respuesta múltiples con una única respuesta correcta.
Sistema de puntuación progresiva:
Primera respuesta correcta: 10 puntos.
Cada respuesta correcta consecutiva duplica la puntuación obtenida.
Al fallar una pregunta:
El jugador pierde todo el puntaje acumulado.
La partida finaliza.

## Ayudas Disponibles

El jugador dispone de cuatro ayudas estratégicas:

Eliminar una respuesta incorrecta.
Opinión del público mediante porcentajes simulados.
Mostrar una pista relacionada con la pregunta.
Cambiar la pregunta actual perdiendo el 50% del puntaje acumulado.

### Interfaz

Diseño responsive.
Tarjetas visuales para preguntas.
Imágenes asociadas a cada pregunta.
Pantalla de inicio.
Pantalla de Game Over.
Experiencia optimizada para escritorio y dispositivos móviles.

## Tecnologías Utilizadas

React 18
TypeScript
Vite
CSS Modules
React Hooks (useState, useEffect y useCallback)
Estructura del Proyecto
src/
├── components/
├── hooks/
├── styles/
├── types/
└── assets/

##  Instalación

Clonar el repositorio:

git clone <url-del-repositorio>

Entrar al directorio:

cd trivia-developer

Instalar dependencias:

npm install

Ejecutar en modo desarrollo:

npm run dev

Generar build de producción:

npm run build

Previsualizar build:

npm run preview

Objetivos de Aprendizaje

## Este proyecto fue desarrollado para practicar:

Desarrollo Frontend con React y TypeScript.
Manejo de estado mediante React Hooks.
Diseño de interfaces responsivas.
Organización de proyectos escalables.
Implementación de lógica de juego.
Buenas prácticas de desarrollo Full Stack.
Desarrollo Asistido por IA

El proyecto fue construido como parte de un reto de programación utilizando asistencia de Inteligencia Artificial dentro del entorno Google Antigravity IDE para acelerar el proceso de diseño, implementación y validación de requisitos.

## Licencia

Proyecto de carácter educativo y demostrativo.

# Spec: Trivia Developer
## Objetivo
Crear una triva de programación con preguntas aleatorias (máximo 30), puntaje y temporizador (3 minutos).
## Stack Tecnológico
- React 18+ con TypeScript
- Vite como bundler
- CSS Modules (NO Tailwind, NO librerías UI externas)
- Sin dependencias adicionales de juegos
## Alcance
INCLUYE:
- Pantalla de inicio con botón "Jugar"
- La pregunta sale en forma de tarjeta y debajo tiene un boton que dice next para cambiar de pregunta.
- Hay tres opciones de respuesta, de las cuales solo una es correcta.
- Se puede usar cuatro ayudas: 
    - Eliminar una opcion incorrecta.
    - Simular opinión del publico: Una barra que indica el porcentaje de personas que creen que esa es la respuesta correcta.
    - Dar una pista.   
    - Cambiar la pregunta y perder la mitad de los puntos
- Temporizador de 3 minutos cuenta regresiva visual
- Sistema de puntuación, cada respuesta correcta da 10 puntos y la siguiente es doble.
- Si falla una pregunta debe empezar desde cero y pierde todo el puntaje.
- Pantalla de Game Over con puntaje final y botón "Jugar de nuevo"
NO INCLUYE:
- Sonidos o audio
- Backend o base de datos
- Autenticación
- Leaderboard persistente

## Requisitos Funcionales
- App debe ser responsiva
- La idea es que sea un juego tipo "trivia", con preguntas y respuestas. 
- La trivia debe tener un límite de tiempo, no puedes tardar mas de 3 minutos en responder todas las preguntas.
- Cada pregunta debe tener una imagen, la pregunta y 3 opciones de respuesta, de las cuales solo una es correcta.
- No deben haber mas de 30 preguntas, y deben ser aleatorias. No pueden repetirse preguntas.
- Las preguntas deben ser orientadas más la lógica de programación.
- Se puede poner preguntas de codigo tipo fill blank, pero con Java, JS o C#.


## Restricciones

- Toda la lógica de estado debe usar React hooks (useState, useEffect, useCallback)
- Los componentes deben estar tipados con TypeScript (no usar 'any')
- La estructura de carpetas debe seguir: src/components/, src/hooks/, src/types/, src/styles/
- Código limpio: nombres descriptivos en inglés, componentes pequeños y reutilizables
## Criterios de Verificación
- El proyecto inicia sin errores con 'npm run dev'
- La tarjeta de pregunta aparece
- El puntaje incrementa correctamente cuando se selecciona la respuesta correcta y pasa la siguiente pregunta
- El temporizador funciona con precisión
- La pantalla de Game Over muestra el puntaje correcto.
- TypeScript compila sin errores ('npm run build')
- Responsive: funciona en pantallas de 320px a 1920px
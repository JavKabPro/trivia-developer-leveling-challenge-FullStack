import React from 'react';
import styles from './StartScreen.module.css';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className={`glass-panel ${styles.container} animate-fade-in`}>
      <h1 className={styles.title}>Trivia Developer</h1>
      <p className={styles.subtitle}>
        Trivia de Programación (Java, JS, C#).<br />
        Responde 30 preguntas antes de que se acaben los 3 minutos.
      </p>
      
      <div className={styles.rules}>
        <h3>Reglas:</h3>
        <ul>
          <li>✔ Cada acierto suma 10 puntos.</li>
          <li>❌ Si te equivocas, ¡pierdes todo! (Game Over)</li>
          <li>💡 Tienes 4 ayudas, úsalas sabiamente.</li>
        </ul>
      </div>

      <button className={`${styles.playButton} animate-pulse`} onClick={onStart}>
        JUGAR AHORA
      </button>
    </div>
  );
};

import React from 'react';
import styles from './GameOverScreen.module.css';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className={`glass-panel ${styles.container} animate-fade-in`}>
      <h1 className={styles.title}>Game Over</h1>
      
      <div className={styles.scoreContainer}>
        <p className={styles.scoreLabel}>Puntuación Final</p>
        <p className={styles.scoreValue}>{score}</p>
      </div>

      <p className={styles.message}>
        {score === 0 
          ? "¡Más suerte para la próxima!" 
          : "¡Buen intento! Sigue practicando tu lógica de programación."}
      </p>

      <button className={styles.restartButton} onClick={onRestart}>
        JUGAR DE NUEVO
      </button>
    </div>
  );
};

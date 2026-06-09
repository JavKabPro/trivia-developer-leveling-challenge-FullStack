import React from 'react';
import type { Lifelines as LifelinesType } from '../../types/game.types';
import styles from './Lifelines.module.css';

interface LifelinesProps {
  lifelines: LifelinesType;
  onFiftyFifty: () => void;
  onAskAudience: () => void;
  onHint: () => void;
  onChangeQuestion: () => void;
}

export const Lifelines: React.FC<LifelinesProps> = ({
  lifelines,
  onFiftyFifty,
  onAskAudience,
  onHint,
  onChangeQuestion
}) => {
  return (
    <div className={styles.container}>
      <button 
        className={`${styles.lifelineBtn} ${!lifelines.fiftyFifty ? styles.used : ''}`}
        onClick={onFiftyFifty}
        disabled={!lifelines.fiftyFifty}
        title="50/50: Eliminar una opción incorrecta"
      >
        50:50
      </button>
      <button 
        className={`${styles.lifelineBtn} ${!lifelines.askAudience ? styles.used : ''}`}
        onClick={onAskAudience}
        disabled={!lifelines.askAudience}
        title="Preguntar al público"
      >
        👥
      </button>
      <button 
        className={`${styles.lifelineBtn} ${!lifelines.hint ? styles.used : ''}`}
        onClick={onHint}
        disabled={!lifelines.hint}
        title="Pista"
      >
        💡
      </button>
      <button 
        className={`${styles.lifelineBtn} ${!lifelines.changeQuestion ? styles.used : ''}`}
        onClick={onChangeQuestion}
        disabled={!lifelines.changeQuestion}
        title="Cambiar pregunta (Pierdes la mitad de los puntos o la siguiente suma solo 5)"
      >
        🔄
      </button>
    </div>
  );
};

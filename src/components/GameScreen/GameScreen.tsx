import React from 'react';
import type { Question, Lifelines as LifelinesType } from '../../types/game.types';
import { Lifelines } from '../Lifelines/Lifelines';
import { QuestionCard } from '../QuestionCard/QuestionCard';
import styles from './GameScreen.module.css';

interface GameScreenProps {
  score: number;
  timeLeft: number;
  currentQuestion: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  lifelines: LifelinesType;
  eliminatedOptions: number[];
  audienceData: number[] | null;
  showHint: boolean;
  onAnswer: (selectedIndex: number) => void;
  onFiftyFifty: () => void;
  onAskAudience: () => void;
  onHint: () => void;
  onChangeQuestion: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  score,
  timeLeft,
  currentQuestion,
  currentQuestionIndex,
  totalQuestions,
  lifelines,
  eliminatedOptions,
  audienceData,
  showHint,
  onAnswer,
  onFiftyFifty,
  onAskAudience,
  onHint,
  onChangeQuestion
}) => {
  // Formatear tiempo en MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const isTimeLow = timeLeft <= 30;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.scoreBoard}>
          <span className={styles.label}>Puntuación</span>
          <span className={styles.score}>{score}</span>
        </div>
        
        <div className={styles.progress}>
          Pregunta {currentQuestionIndex + 1} / {totalQuestions}
        </div>

        <div className={`${styles.timerBoard} ${isTimeLow ? styles.timeLow : ''}`}>
          <span className={styles.label}>Tiempo</span>
          <span className={styles.time}>{formatTime(timeLeft)}</span>
        </div>
      </header>

      <main className={styles.main}>
        <Lifelines 
          lifelines={lifelines}
          onFiftyFifty={onFiftyFifty}
          onAskAudience={onAskAudience}
          onHint={onHint}
          onChangeQuestion={onChangeQuestion}
        />

        <QuestionCard 
          question={currentQuestion}
          eliminatedOptions={eliminatedOptions}
          audienceData={audienceData}
          showHint={showHint}
          onAnswer={onAnswer}
        />
      </main>
    </div>
  );
};

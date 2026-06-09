import React, { useState, useEffect } from 'react';
import type { Question } from '../../types/game.types';
import styles from './QuestionCard.module.css';

interface QuestionCardProps {
  question: Question;
  eliminatedOptions: number[];
  audienceData: number[] | null;
  showHint: boolean;
  onAnswer: (selectedIndex: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  eliminatedOptions,
  audienceData,
  showHint,
  onAnswer
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Reset selection when question changes
  useEffect(() => {
    setSelectedIndex(null);
  }, [question.id]);

  const handleNext = () => {
    if (selectedIndex !== null) {
      onAnswer(selectedIndex);
    }
  };

  return (
    <div className={`glass-panel ${styles.card} animate-fade-in`}>
      {question.imagePlaceholder && (
        <div className={styles.imageContainer}>
          <img src={question.imagePlaceholder} alt="Question context" className={styles.image} />
        </div>
      )}
      
      <h2 className={styles.questionText}>{question.text}</h2>
      
      {question.codeSnippet && (
        <pre className={styles.codeSnippet}>
          <code>{question.codeSnippet}</code>
        </pre>
      )}

      {showHint && (
        <div className={styles.hintBox}>
          <strong>Pista:</strong> {question.hint}
        </div>
      )}

      <div className={styles.optionsContainer}>
        {question.options.map((option, index) => {
          const isEliminated = eliminatedOptions.includes(index);
          const isSelected = selectedIndex === index;
          
          return (
            <button
              key={index}
              className={`${styles.optionBtn} ${isSelected ? styles.selected : ''} ${isEliminated ? styles.eliminated : ''}`}
              onClick={() => !isEliminated && setSelectedIndex(index)}
              disabled={isEliminated}
            >
              <span className={styles.optionText}>{option}</span>
              {audienceData && !isEliminated && (
                <div className={styles.audienceBarContainer}>
                  <div 
                    className={styles.audienceBar} 
                    style={{ width: `${audienceData[index]}%` }}
                  ></div>
                  <span className={styles.audienceText}>{audienceData[index]}%</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <button 
        className={styles.nextBtn} 
        onClick={handleNext}
        disabled={selectedIndex === null}
      >
        NEXT
      </button>
    </div>
  );
};

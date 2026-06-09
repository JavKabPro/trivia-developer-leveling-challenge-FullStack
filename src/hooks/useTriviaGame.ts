import { useState, useCallback, useMemo } from 'react';
import type { GameState, Question, Lifelines } from '../types/game.types';
import { questionsBank } from '../data/questions';

export const useTriviaGame = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lifelines, setLifelines] = useState<Lifelines>({
    fiftyFifty: true,
    askAudience: true,
    hint: true,
    changeQuestion: true,
  });

  // States for active lifelines in the current question
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [audienceData, setAudienceData] = useState<number[] | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [halfPointsNext, setHalfPointsNext] = useState(false);

  const startGame = useCallback(() => {
    // Shuffle and pick max 30 questions
    const shuffled = [...questionsBank].sort(() => Math.random() - 0.5).slice(0, 30);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setGameState('PLAYING');
    setLifelines({
      fiftyFifty: true,
      askAudience: true,
      hint: true,
      changeQuestion: true,
    });
    resetQuestionState();
    setHalfPointsNext(false);
  }, []);

  const resetQuestionState = useCallback(() => {
    setEliminatedOptions([]);
    setAudienceData(null);
    setShowHint(false);
  }, []);

  const currentQuestion = useMemo(() => {
    if (questions.length === 0 || currentIndex >= questions.length) return null;
    return questions[currentIndex];
  }, [questions, currentIndex]);

  const answerQuestion = useCallback((selectedIndex: number) => {
    if (!currentQuestion) return;

    if (selectedIndex === currentQuestion.correctAnswerIndex) {
      // Correct
      let pointsToAdd = 10;
      if (halfPointsNext) {
        pointsToAdd = 5;
        setHalfPointsNext(false);
      }
      setScore((prev) => prev + pointsToAdd);

      if (currentIndex + 1 >= questions.length) {
        setGameState('GAMEOVER'); // Won the game
      } else {
        setCurrentIndex((prev) => prev + 1);
        resetQuestionState();
      }
    } else {
      // Wrong - Game Over
      setGameState('GAMEOVER');
    }
  }, [currentQuestion, currentIndex, questions.length, halfPointsNext, resetQuestionState]);

  const useFiftyFifty = useCallback(() => {
    if (!lifelines.fiftyFifty || !currentQuestion) return;
    setLifelines((prev) => ({ ...prev, fiftyFifty: false }));
    
    const incorrectIndexes = [0, 1, 2].filter((i) => i !== currentQuestion.correctAnswerIndex);
    // Remove one incorrect randomly, leaving 1 correct and 1 incorrect
    const toEliminate = incorrectIndexes[Math.floor(Math.random() * incorrectIndexes.length)];
    setEliminatedOptions([toEliminate]);
  }, [lifelines.fiftyFifty, currentQuestion]);

  const useAskAudience = useCallback(() => {
    if (!lifelines.askAudience || !currentQuestion) return;
    setLifelines((prev) => ({ ...prev, askAudience: false }));

    const data = [0, 0, 0];
    const correct = currentQuestion.correctAnswerIndex;
    // Ensure the correct answer has the highest percentage usually
    const correctPct = Math.floor(Math.random() * 30) + 50; // 50-80%
    data[correct] = correctPct;
    
    const remaining = 100 - correctPct;
    const incorrect1 = [0, 1, 2].find(i => i !== correct)!;
    const incorrect2 = [0, 1, 2].find(i => i !== correct && i !== incorrect1)!;
    
    const pct1 = Math.floor(Math.random() * remaining);
    data[incorrect1] = pct1;
    data[incorrect2] = remaining - pct1;
    
    setAudienceData(data);
  }, [lifelines.askAudience, currentQuestion]);

  const useHint = useCallback(() => {
    if (!lifelines.hint) return;
    setLifelines((prev) => ({ ...prev, hint: false }));
    setShowHint(true);
  }, [lifelines.hint]);

  const useChangeQuestion = useCallback(() => {
    if (!lifelines.changeQuestion || !currentQuestion) return;
    setLifelines((prev) => ({ ...prev, changeQuestion: false }));
    
    if (score === 0) {
      setHalfPointsNext(true);
    } else {
      setScore((prev) => Math.floor(prev / 2));
    }

    if (currentIndex + 1 >= questions.length) {
      setGameState('GAMEOVER');
    } else {
      setCurrentIndex((prev) => prev + 1);
      resetQuestionState();
    }
  }, [lifelines.changeQuestion, currentQuestion, score, currentIndex, questions.length, resetQuestionState]);

  const endGame = useCallback(() => {
    setGameState('GAMEOVER');
  }, []);

  return {
    gameState,
    score,
    currentQuestion,
    currentQuestionIndex: currentIndex,
    totalQuestions: questions.length,
    lifelines,
    eliminatedOptions,
    audienceData,
    showHint,
    startGame,
    answerQuestion,
    useFiftyFifty,
    useAskAudience,
    useHint,
    useChangeQuestion,
    endGame
  };
};

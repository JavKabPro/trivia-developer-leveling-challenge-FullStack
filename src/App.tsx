import React, { useEffect } from 'react';
import { useTriviaGame } from './hooks/useTriviaGame';
import { useTimer } from './hooks/useTimer';
import { StartScreen } from './components/StartScreen/StartScreen';
import { GameScreen } from './components/GameScreen/GameScreen';
import { GameOverScreen } from './components/GameOverScreen/GameOverScreen';
import './styles/globals.css';

const App: React.FC = () => {
  const {
    gameState,
    score,
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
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
  } = useTriviaGame();

  const { timeLeft, start, reset } = useTimer(180); // 3 minutes = 180 seconds

  // Handle timer end
  useEffect(() => {
    if (gameState === 'PLAYING' && timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameState, endGame]);

  const handleStartGame = () => {
    startGame();
    reset(180);
    start();
  };

  const handleRestartGame = () => {
    handleStartGame();
  };

  return (
    <>
      {gameState === 'START' && (
        <StartScreen onStart={handleStartGame} />
      )}

      {gameState === 'PLAYING' && currentQuestion && (
        <GameScreen 
          score={score}
          timeLeft={timeLeft}
          currentQuestion={currentQuestion}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={totalQuestions}
          lifelines={lifelines}
          eliminatedOptions={eliminatedOptions}
          audienceData={audienceData}
          showHint={showHint}
          onAnswer={answerQuestion}
          onFiftyFifty={useFiftyFifty}
          onAskAudience={useAskAudience}
          onHint={useHint}
          onChangeQuestion={useChangeQuestion}
        />
      )}

      {gameState === 'GAMEOVER' && (
        <GameOverScreen 
          score={score} 
          onRestart={handleRestartGame} 
        />
      )}
    </>
  );
};

export default App;

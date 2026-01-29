import { useState, useCallback } from 'react';
import GameCanvas from './components/GameCanvas';
import GameUI from './components/GameUI';
import { getExperienceForLevel } from './utils/gameLogic';

function App() {
  const [gameState, setGameState] = useState('start');
  const [playerStats, setPlayerStats] = useState({
    health: 100,
    maxHealth: 100,
    experience: 0,
    level: 1,
    score: 0
  });
  
  const experienceToNextLevel = getExperienceForLevel(playerStats.level);
  
  const handleStart = useCallback(() => {
    setGameState('playing');
    setPlayerStats({
      health: 100,
      maxHealth: 100,
      experience: 0,
      level: 1,
      score: 0
    });
  }, []);
  
  const handleRestart = useCallback(() => {
    setGameState('start');
  }, []);
  
  const handleGameOver = useCallback(() => {
    setGameState('gameOver');
  }, []);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-red-950 to-orange-950 flex items-center justify-center p-8">
      <div className="relative">
        <GameCanvas
          gameState={gameState}
          onGameOver={handleGameOver}
        />
        
        <GameUI
          {...playerStats}
          experienceToNextLevel={experienceToNextLevel}
          gameState={gameState}
          onStart={handleStart}
          onRestart={handleRestart}
        />
      </div>
    </div>
  );
}

export default App;
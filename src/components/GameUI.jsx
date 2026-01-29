import { Heart, Zap, Trophy, Play, RotateCcw } from 'lucide-react';
import { cn } from '../lib/utils';

export default function GameUI({
  health,
  maxHealth,
  experience,
  experienceToNextLevel,
  level,
  score,
  gameState,
  onStart,
  onRestart
}) {
  const healthPercent = (health / maxHealth) * 100;
  const expPercent = (experience / experienceToNextLevel) * 100;
  
  return (
    <>
      {/* 상단 UI */}
      {gameState === 'playing' && (
        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-gray-900/90 to-transparent pointer-events-none">
          <div className="max-w-4xl mx-auto space-y-3">
            {/* 체력바 */}
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-red-500 fill-red-500" />
              <div className="flex-1 h-6 bg-gray-800 rounded-full overflow-hidden border-2 border-gray-700">
                <div
                  className={cn(
                    "h-full transition-all duration-300",
                    healthPercent > 50 ? "bg-green-500" : healthPercent > 25 ? "bg-yellow-500" : "bg-red-500"
                  )}
                  style={{ width: `${healthPercent}%` }}
                />
              </div>
              <span className="text-white font-bold min-w-[80px] text-right">
                {health} / {maxHealth}
              </span>
            </div>
            
            {/* 경험치바 */}
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-amber-400 fill-amber-400" />
              <div className="flex-1 h-6 bg-gray-800 rounded-full overflow-hidden border-2 border-gray-700">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-300"
                  style={{ width: `${expPercent}%` }}
                />
              </div>
              <span className="text-white font-bold min-w-[80px] text-right">
                레벨 {level}
              </span>
            </div>
            
            {/* 점수 */}
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-amber-400" />
              <span className="text-white font-bold text-xl">
                점수: {score.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
      
      {/* 시작 화면 */}
      {gameState === 'start' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/95">
          <div className="text-center space-y-6 animate-in fade-in duration-500">
            <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-400">
              뱀파이어 서바이버
            </h1>
            <p className="text-gray-300 text-xl">
              마우스로 이동하며 적을 물리치세요!
            </p>
            <button
              onClick={onStart}
              className={cn(
                "px-8 py-4 bg-gradient-to-r from-red-500 to-red-700",
                "text-white text-xl font-bold rounded-lg",
                "hover:from-red-600 hover:to-red-800",
                "transition-all duration-200 hover:scale-105",
                "shadow-lg shadow-red-500/50",
                "flex items-center gap-3 mx-auto"
              )}
            >
              <Play className="w-6 h-6" />
              게임 시작
            </button>
            <div className="text-gray-400 text-sm mt-8">
              <p>• WASD 또는 마우스로 이동</p>
              <p>• 적과 부딪히면 자동 공격</p>
              <p>• 경험치를 모아 레벨업!</p>
            </div>
          </div>
        </div>
      )}
      
      {/* 게임 오버 */}
      {gameState === 'gameOver' && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/95">
          <div className="text-center space-y-6 animate-in fade-in duration-500">
            <h2 className="text-5xl font-bold text-red-500">게임 오버</h2>
            <div className="space-y-2">
              <p className="text-gray-300 text-2xl">최종 점수: {score.toLocaleString()}</p>
              <p className="text-gray-400">도달 레벨: {level}</p>
            </div>
            <button
              onClick={onRestart}
              className={cn(
                "px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-700",
                "text-white text-xl font-bold rounded-lg",
                "hover:from-amber-600 hover:to-amber-800",
                "transition-all duration-200 hover:scale-105",
                "shadow-lg shadow-amber-500/50",
                "flex items-center gap-3 mx-auto"
              )}
            >
              <RotateCcw className="w-6 h-6" />
              다시 시작
            </button>
          </div>
        </div>
      )}
    </>
  );
}
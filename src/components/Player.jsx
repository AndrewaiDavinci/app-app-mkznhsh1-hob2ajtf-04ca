import { Heart } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Player({ x, y, width, height, health, maxHealth, level }) {
  const healthPercent = (health / maxHealth) * 100;
  
  return (
    <div
      className="absolute transition-transform duration-75"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      {/* 플레이어 캐릭터 */}
      <div className="relative w-full h-full">
        <div className={cn(
          "w-full h-full rounded-full bg-gradient-to-br from-red-500 to-red-700",
          "border-4 border-amber-400 shadow-lg shadow-red-500/50",
          "flex items-center justify-center text-white font-bold text-lg",
          "animate-pulse"
        )}>
          {level}
        </div>
        
        {/* 체력바 */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full transition-all duration-300",
              healthPercent > 50 ? "bg-green-500" : healthPercent > 25 ? "bg-yellow-500" : "bg-red-500"
            )}
            style={{ width: `${healthPercent}%` }}
          />
        </div>
        
        {/* 체력 아이콘 */}
        <Heart className="absolute -top-6 -left-6 w-4 h-4 text-red-500 fill-red-500" />
      </div>
    </div>
  );
}
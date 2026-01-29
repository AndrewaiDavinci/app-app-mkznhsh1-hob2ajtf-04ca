import { cn } from '../lib/utils';

export default function Enemy({ x, y, width, height, health, maxHealth }) {
  const healthPercent = (health / maxHealth) * 100;
  
  return (
    <div
      className="absolute transition-transform duration-100"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      {/* 적 캐릭터 */}
      <div className="relative w-full h-full">
        <div className={cn(
          "w-full h-full rounded bg-gradient-to-br from-orange-900 to-orange-950",
          "border-2 border-orange-700 shadow-md shadow-orange-900/50",
          "flex items-center justify-center"
        )}>
          <div className="w-2 h-2 bg-red-600 rounded-full" />
        </div>
        
        {/* 체력바 */}
        {health < maxHealth && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-500 transition-all duration-200"
              style={{ width: `${healthPercent}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
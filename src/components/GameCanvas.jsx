import { useCallback, useState, useRef } from 'react';
import { useGameLoop } from '../hooks/useGameLoop';
import { checkCollision, calculateDistance, normalizeVector, spawnEnemy } from '../utils/gameLogic';
import Player from './Player';
import Enemy from './Enemy';

export default function GameCanvas({ gameState, onGameOver }) {
  const [player, setPlayer] = useState({
    x: 400,
    y: 300,
    width: 32,
    height: 32,
    health: 100,
    maxHealth: 100,
    speed: 3,
    damage: 10
  });
  
  const [enemies, setEnemies] = useState([]);
  const [level, setLevel] = useState(1);
  const mousePos = useRef({ x: 400, y: 300 });
  const lastSpawnTime = useRef(0);
  const lastDamageTime = useRef({});
  
  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mousePos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }, []);
  
  const gameUpdate = useCallback((deltaTime) => {
    if (gameState !== 'playing') return;
    
    const dt = deltaTime / 16;
    
    // 플레이어 이동 (마우스 방향으로)
    setPlayer(prev => {
      const dx = mousePos.current.x - prev.x;
      const dy = mousePos.current.y - prev.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance > 5) {
        const normalized = normalizeVector(dx, dy);
        return {
          ...prev,
          x: Math.max(16, Math.min(784, prev.x + normalized.x * prev.speed * dt)),
          y: Math.max(16, Math.min(584, prev.y + normalized.y * prev.speed * dt))
        };
      }
      return prev;
    });
    
    // 적 스폰
    const currentTime = Date.now();
    if (currentTime - lastSpawnTime.current > 2000) {
      setEnemies(prev => [
        ...prev,
        spawnEnemy(800, 600, player)
      ]);
      lastSpawnTime.current = currentTime;
    }
    
    // 적 이동 및 충돌 감지
    setEnemies(prev => {
      return prev
        .map(enemy => {
          const dx = player.x - enemy.x;
          const dy = player.y - enemy.y;
          const normalized = normalizeVector(dx, dy);
          
          return {
            ...enemy,
            x: enemy.x + normalized.x * enemy.speed * dt,
            y: enemy.y + normalized.y * enemy.speed * dt
          };
        })
        .filter(enemy => enemy.health > 0);
    });
    
    // 충돌 및 데미지 처리
    setEnemies(prevEnemies => {
      let updatedEnemies = [...prevEnemies];
      let playerDamaged = false;
      
      updatedEnemies.forEach((enemy, index) => {
        if (checkCollision(player, enemy)) {
          // 플레이어가 적에게 데미지
          updatedEnemies[index] = {
            ...enemy,
            health: enemy.health - player.damage
          };
          
          // 적이 플레이어에게 데미지 (1초에 한 번)
          const now = Date.now();
          if (!lastDamageTime.current[enemy.id] || now - lastDamageTime.current[enemy.id] > 1000) {
            lastDamageTime.current[enemy.id] = now;
            playerDamaged = true;
          }
        }
      });
      
      if (playerDamaged) {
        setPlayer(prev => {
          const newHealth = prev.health - 5;
          if (newHealth <= 0) {
            onGameOver();
          }
          return { ...prev, health: Math.max(0, newHealth) };
        });
      }
      
      return updatedEnemies.filter(e => e.health > 0);
    });
  }, [gameState, player, onGameOver]);
  
  useGameLoop(gameUpdate, gameState === 'playing');
  
  return (
    <div
      className="relative w-[800px] h-[600px] bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden rounded-lg shadow-2xl cursor-none"
      onMouseMove={handleMouseMove}
    >
      {/* 격자 배경 */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(#fbbf24 1px, transparent 1px), linear-gradient(90deg, #fbbf24 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* 플레이어 */}
      <Player {...player} level={level} />
      
      {/* 적들 */}
      {enemies.map(enemy => (
        <Enemy key={enemy.id} {...enemy} />
      ))}
      
      {/* 커스텀 커서 */}
      <div
        className="absolute w-4 h-4 border-2 border-red-500 rounded-full pointer-events-none animate-ping"
        style={{
          left: `${mousePos.current.x}px`,
          top: `${mousePos.current.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </div>
  );
}
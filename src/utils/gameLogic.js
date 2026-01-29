// 충돌 감지 및 게임 로직 유틸리티

export function checkCollision(rect1, rect2) {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
}

export function calculateDistance(pos1, pos2) {
  const dx = pos2.x - pos1.x;
  const dy = pos2.y - pos1.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function normalizeVector(x, y) {
  const length = Math.sqrt(x * x + y * y);
  if (length === 0) return { x: 0, y: 0 };
  return { x: x / length, y: y / length };
}

export function getExperienceForLevel(level) {
  return Math.floor(50 * Math.pow(1.5, level - 1));
}

export function calculateDamage(baseDamage, level) {
  return baseDamage + level * 2;
}

export function spawnEnemy(gameWidth, gameHeight, playerPos) {
  const side = Math.floor(Math.random() * 4);
  let x, y;
  
  switch (side) {
    case 0: // 위
      x = Math.random() * gameWidth;
      y = -30;
      break;
    case 1: // 오른쪽
      x = gameWidth + 30;
      y = Math.random() * gameHeight;
      break;
    case 2: // 아래
      x = Math.random() * gameWidth;
      y = gameHeight + 30;
      break;
    default: // 왼쪽
      x = -30;
      y = Math.random() * gameHeight;
  }
  
  return {
    id: Date.now() + Math.random(),
    x,
    y,
    width: 24,
    height: 24,
    health: 30,
    maxHealth: 30,
    speed: 1 + Math.random() * 0.5,
    damage: 5
  };
}
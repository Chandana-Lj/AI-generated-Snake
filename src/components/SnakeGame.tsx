import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 80;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] px-4 items-end mb-4">
        <div className="flex flex-col">
          <span className="text-magenta text-sm font-pixel">DATA_HARVESTED</span>
          <div className="text-cyan font-pixel text-4xl tracking-tighter animate-glitch">
            {score.toString().padStart(3, '0')}
          </div>
        </div>
        <div className="text-magenta font-pixel text-xl uppercase animate-pulse">
          {isGameOver ? 'FATAL_ERR' : isPaused ? 'SYS_HALT' : 'ACTIVE'}
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-cyan"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake */}
        {snake.map((segment, i) => {
          const isHead = i === 0;
          const opacity = Math.max(0.2, 1 - (i / snake.length) * 0.8);
          const size = isHead ? 20 : 18 - (i / snake.length) * 4;
          const offset = (20 - size) / 2;

          return (
            <div
              key={i}
              className={`absolute ${isHead ? 'bg-cyan z-20' : 'bg-cyan/80 z-10'}`}
              style={{
                width: size,
                height: size,
                left: segment.x * 20 + offset,
                top: segment.y * 20 + offset,
                opacity: opacity,
                boxShadow: !isHead ? `0 0 ${10 - (i / snake.length) * 8}px #00FFFF` : undefined,
                transition: 'all 0.08s linear'
              }}
            />
          );
        })}

        {/* Food */}
        <div
          className="absolute bg-magenta shadow-[0_0_10px_#FF00FF] animate-pulse"
          style={{
            width: 16,
            height: 16,
            left: food.x * 20 + 2,
            top: food.y * 20 + 2,
          }}
        />

        {isGameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-30 border-4 border-magenta">
            <h2 className="text-3xl font-pixel text-magenta mb-6 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
            <button 
              onClick={resetGame}
              className="px-6 py-3 border-2 border-cyan text-cyan hover:bg-cyan hover:text-black transition-all font-pixel uppercase text-sm sharp-shadow-cyan"
            >
              REBOOT_SYS
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30 backdrop-blur-sm">
            <button 
              onClick={() => setIsPaused(false)}
              className="text-xl font-pixel text-cyan animate-pulse"
            >
              &gt; PRESS_SPACE
            </button>
          </div>
        )}
      </div>

      <div className="text-sm text-magenta/60 font-term uppercase tracking-widest mt-4">
        &gt; INPUT: ARROWS // HALT: SPACE
      </div>
    </div>
  );
}

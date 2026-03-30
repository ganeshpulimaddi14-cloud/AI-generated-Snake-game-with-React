import { motion } from 'motion/react';
import React, { useCallback, useEffect, useRef, useState } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameOver) return;
      
      const { key } = e;
      const currentDir = directionRef.current;
      
      if (key === 'ArrowUp' || key === 'w') {
        if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
      } else if (key === 'ArrowDown' || key === 's') {
        if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
      } else if (key === 'ArrowLeft' || key === 'a') {
        if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
      } else if (key === 'ArrowRight' || key === 'd') {
        if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
      } else if (key === ' ') {
        setIsPaused(p => !p);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check collision with walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4 border-2 border-[var(--color-cyan-glitch)] relative bg-black/50 backdrop-blur-sm shadow-[0_0_15px_var(--color-cyan-glitch)]">
      
      <div className="absolute top-4 left-4 text-xs tracking-widest uppercase opacity-70">
        SYS.SCORE: <span className="text-[var(--color-magenta-glitch)]">{score.toString().padStart(4, '0')}</span>
      </div>
      
      <div className="absolute top-4 right-4 text-xs tracking-widest uppercase opacity-70">
        {isPaused ? 'PAUSED' : 'ACTIVE'}
      </div>

      <div 
        className="grid bg-black/80 border border-[var(--color-magenta-glitch)] shadow-[0_0_10px_var(--color-magenta-glitch)]"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
          width: 'min(100%, 400px)',
          aspectRatio: '1/1'
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => {
          const x = index % GRID_SIZE;
          const y = Math.floor(index / GRID_SIZE);
          const isSnakeHead = snake[0].x === x && snake[0].y === y;
          const isSnakeBody = snake.some((segment, i) => i !== 0 && segment.x === x && segment.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div
              key={index}
              className={`w-full h-full border border-white/5 ${
                isSnakeHead ? 'bg-[var(--color-cyan-glitch)] shadow-[0_0_8px_var(--color-cyan-glitch)] z-10' :
                isSnakeBody ? 'bg-[var(--color-cyan-glitch)] opacity-80' :
                isFood ? 'bg-[var(--color-magenta-glitch)] shadow-[0_0_8px_var(--color-magenta-glitch)] animate-pulse' :
                'bg-transparent'
              }`}
            />
          );
        })}
      </div>

      {gameOver && (
        <motion.div 
          initial={{ opacity: 0, scale: 1.1, skewX: 10 }}
          animate={{ opacity: 1, scale: 1, skewX: 0 }}
          className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 backdrop-blur-md"
        >
          <div className="border-4 border-dashed border-[var(--color-cyan-glitch)] p-8 flex flex-col items-center bg-black/50 shadow-[0_0_20px_var(--color-cyan-glitch)]">
            <motion.h2 
              animate={{ x: [-2, 2, -2, 2, 0], y: [2, -2, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 0.2 }}
              className="text-4xl md:text-5xl mb-6 text-[var(--color-magenta-glitch)] glitch-text tracking-widest" 
              data-text="FATAL ERROR"
            >
              FATAL ERROR
            </motion.h2>
            <p className="mb-8 text-sm opacity-80">SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="px-8 py-4 border-2 border-[var(--color-cyan-glitch)] text-[var(--color-cyan-glitch)] hover:bg-[var(--color-cyan-glitch)] hover:text-black transition-colors uppercase text-sm tracking-widest shadow-[0_0_15px_var(--color-cyan-glitch)]"
            >
              REBOOT_SYSTEM
            </button>
          </div>
        </motion.div>
      )}
      
      <div className="mt-6 text-[8px] opacity-50 uppercase tracking-widest text-center">
        USE ARROWS/WASD TO NAVIGATE. SPACE TO PAUSE.
      </div>
    </div>
  );
}

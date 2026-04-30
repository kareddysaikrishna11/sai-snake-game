import React, { useState, useEffect, useRef, useCallback } from "react";

const GRID_SIZE = 22;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 120;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  const directionRef = useRef(direction);
  const snakeRef = useRef(snake);

  useEffect(() => {
    directionRef.current = direction;
    snakeRef.current = snake;
  }, [direction, snake]);

  const generateFood = useCallback(
    (currentSnake: { x: number; y: number }[]) => {
      let newFood;
      while (true) {
        newFood = {
          x: Math.floor(Math.random() * GRID_SIZE),
          y: Math.floor(Math.random() * GRID_SIZE),
        };

        const onSnake = currentSnake.some(
          (segment) => segment.x === newFood.x && segment.y === newFood.y,
        );
        if (!onSnake) {
          break;
        }
      }
      return newFood;
    },
    [],
  );

  const startGame = () => {
    setHasStarted(true);
    resetGame();
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)
      ) {
        e.preventDefault();
      }

      if (!hasStarted) {
        if (e.key === " " || e.key === "Enter") {
          startGame();
        }
        return;
      }

      if (gameOver) {
        if (e.key === " " || e.key === "Enter") {
          resetGame();
        }
        return;
      }

      const currentDir = directionRef.current;
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case "ArrowDown":
        case "s":
        case "S":
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case "ArrowRight":
        case "d":
        case "D":
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case " ":
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameOver, hasStarted]);

  useEffect(() => {
    if (!hasStarted || gameOver || isPaused) return;

    const moveSnake = () => {
      const currentSnake = [...snakeRef.current];
      const head = { ...currentSnake[0] };
      const currentDir = directionRef.current;

      head.x += currentDir.x;
      head.y += currentDir.y;

      // Check collision with walls
      if (
        head.x < 0 ||
        head.x >= GRID_SIZE ||
        head.y < 0 ||
        head.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return;
      }

      // Check collision with self
      if (
        currentSnake.some(
          (segment) => segment.x === head.x && segment.y === head.y,
        )
      ) {
        setGameOver(true);
        return;
      }

      currentSnake.unshift(head);

      // Check food
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(currentSnake));
      } else {
        currentSnake.pop();
      }

      setSnake(currentSnake);
    };

    const interval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(interval);
  }, [gameOver, isPaused, food, generateFood, hasStarted]);

  return (
    <>
      <div className="absolute top-8 left-8 flex items-center gap-2">
        <div className="w-2 h-2 bg-lime-400 rounded-full animate-pulse"></div>
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-lime-400">Session Active</span>
      </div>

      {/* We had score here in aside in Immersive layout, but I will put it floating top right */}
      <div className="absolute top-8 right-8 text-right">
        <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Score</div>
        <div className="text-4xl font-black font-mono text-lime-400 neon-text-lime">{score}</div>
      </div>

      <div className="flex flex-col items-center">
        <div
          className="relative neon-border-cyan rounded-xl bg-slate-950/50 overflow-hidden"
          style={{
            width: `${GRID_SIZE * CELL_SIZE}px`,
            height: `${GRID_SIZE * CELL_SIZE}px`,
            backgroundImage: "radial-gradient(circle, #1e293b 1px, transparent 1px)",
            backgroundSize: "20px 20px"
          }}
        >
          {snake.map((segment, i) => (
            <div
              key={i}
              className={`snake-dot ${i === 0 ? "snake-head z-10" : "snake-body z-0"}`}
              style={{
                width: `${CELL_SIZE - 2}px`,
                height: `${CELL_SIZE - 2}px`,
                left: `${segment.x * CELL_SIZE + 1}px`,
                top: `${segment.y * CELL_SIZE + 1}px`,
              }}
            />
          ))}

          <div
            className="absolute food animate-pulse z-0"
            style={{
              width: `${CELL_SIZE - 6}px`,
              height: `${CELL_SIZE - 6}px`,
              left: `${food.x * CELL_SIZE + 3}px`,
              top: `${food.y * CELL_SIZE + 3}px`,
            }}
          />

          {!hasStarted && (
            <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center backdrop-blur-sm z-20">
              <button
                onClick={startGame}
                className="px-6 py-2 border-2 text-cyan-400 border-cyan-400 hover:bg-cyan-400 hover:text-black transition-all rounded font-bold uppercase tracking-[0.2em] shadow-[0_0_15px_rgba(34,211,238,0.4)]"
              >
                Start System
              </button>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center backdrop-blur-sm z-20">
              <h3 className="text-3xl font-black text-fuchsia-500 mb-2 tracking-widest neon-text-fuchsia drop-shadow-[0_0_10px_rgba(232,121,249,0.8)]">
                SYSTEM FAILURE
              </h3>
              <p className="text-slate-200 font-mono mb-6">
                FINAL SCORE: {score}
              </p>
              <button
                onClick={resetGame}
                className="px-6 py-2 border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black transition-all rounded font-bold uppercase tracking-widest text-xs"
              >
                Reboot (Space)
              </button>
            </div>
          )}

          {isPaused && !gameOver && hasStarted && (
            <div className="absolute inset-0 bg-slate-950/60 flex items-center justify-center backdrop-blur-md z-20">
              <h3 className="text-xl font-bold text-slate-100 tracking-[0.5em] animate-pulse">
                PAUSED
              </h3>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 text-center text-[10px] text-slate-500 uppercase tracking-widest font-semibold flex justify-center gap-8">
        <span>Use Arrow Keys or WASD to Navigate</span>
        <span>Space to Pause/Reboot</span>
      </div>
    </>
  );
}

import React, { useRef, useEffect, useState } from "react";
import Paddle from "./Paddle";
import Ball from "./Ball";
import "./PongGame.css";

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const PADDLE_WIDTH = 12;
const PADDLE_HEIGHT = 80;
const BALL_RADIUS = 10;
const PLAYER_X = 20;
const AI_X = CANVAS_WIDTH - PADDLE_WIDTH - 20;
const AI_REACTIVITY = 0.10;

function getInitialBall() {
  const direction = Math.random() > 0.5 ? 1 : -1;
  return {
    x: CANVAS_WIDTH / 2,
    y: CANVAS_HEIGHT / 2,
    vx: 5 * direction,
    vy: 3 * (Math.random() > 0.5 ? 1 : -1),
  };
}

function PongGame() {
  // Game state
  const [playerY, setPlayerY] = useState((CANVAS_HEIGHT - PADDLE_HEIGHT) / 2);
  const [aiY, setAiY] = useState((CANVAS_HEIGHT - PADDLE_HEIGHT) / 2);
  const [ball, setBall] = useState(getInitialBall());
  const [playerScore, setPlayerScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);

  // Refs for animation loop
  const requestRef = useRef();
  const ballRef = useRef(ball);
  const aiYRef = useRef(aiY);
  const playerYRef = useRef(playerY);

  // Utility
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  // Mouse control for player paddle
  useEffect(() => {
    function handleMouseMove(e) {
      const rect = document.getElementById("pong-area").getBoundingClientRect();
      const scaleY = CANVAS_HEIGHT / rect.height;
      let newY = (e.clientY - rect.top) * scaleY - PADDLE_HEIGHT / 2;
      newY = clamp(newY, 0, CANVAS_HEIGHT - PADDLE_HEIGHT);
      setPlayerY(newY);
      playerYRef.current = newY;
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Animation/game logic loop
  useEffect(() => {
    // Keep refs up to date
  ballRef.current = ball;
  aiYRef.current = aiY;
  playerYRef.current = playerY;

    function updateGame() {
      // Use refs for all game state
      let newBall = { ...ballRef.current };
      let newAiY = aiYRef.current;
      let newPlayerY = playerYRef.current;
      let nextPlayerScore = playerScore;
      let nextAiScore = aiScore;

      // Move ball
      newBall.x += newBall.vx;
      newBall.y += newBall.vy;

      // Top/bottom collision
      if (newBall.y - BALL_RADIUS < 0) {
        newBall.y = BALL_RADIUS;
        newBall.vy *= -1;
      }
      if (newBall.y + BALL_RADIUS > CANVAS_HEIGHT) {
        newBall.y = CANVAS_HEIGHT - BALL_RADIUS;
        newBall.vy *= -1;
      }

      // Paddle collision (player)
      if (
        newBall.x - BALL_RADIUS < PLAYER_X + PADDLE_WIDTH &&
        newBall.y > newPlayerY &&
        newBall.y < newPlayerY + PADDLE_HEIGHT
      ) {
        newBall.x = PLAYER_X + PADDLE_WIDTH + BALL_RADIUS;
        newBall.vx *= -1.05;
        let hitPos = (newBall.y - (newPlayerY + PADDLE_HEIGHT / 2)) / (PADDLE_HEIGHT / 2);
        newBall.vy += hitPos * 3;
      }

      // Paddle collision (AI)
      if (
        newBall.x + BALL_RADIUS > AI_X &&
        newBall.y > newAiY &&
        newBall.y < newAiY + PADDLE_HEIGHT
      ) {
        newBall.x = AI_X - BALL_RADIUS;
        newBall.vx *= -1.05;
        let hitPos = (newBall.y - (newAiY + PADDLE_HEIGHT / 2)) / (PADDLE_HEIGHT / 2);
        newBall.vy += hitPos * 3;
      }

      // Score check
      let scored = false;
      if (newBall.x < 0) {
        setAiScore(prev => prev + 1);
        newBall = getInitialBall();
        scored = true;
      }
      if (newBall.x > CANVAS_WIDTH) {
        setPlayerScore(prev => prev + 1);
        newBall = getInitialBall();
        scored = true;
      }

      // AI paddle follows ball
      let aiTarget = newBall.y - PADDLE_HEIGHT / 2;
      newAiY += (aiTarget - newAiY) * AI_REACTIVITY;
      newAiY = clamp(newAiY, 0, CANVAS_HEIGHT - PADDLE_HEIGHT);

      // Update refs for next frame
      ballRef.current = newBall;
      aiYRef.current = newAiY;

      // State updates for rendering
      setBall(newBall);
      setAiY(newAiY);
  // Do not set scores unless a point is scored (handled above)

      requestRef.current = requestAnimationFrame(updateGame);
    }
    requestRef.current = requestAnimationFrame(updateGame);
    return () => cancelAnimationFrame(requestRef.current);
    // eslint-disable-next-line
  }, []);

  return (
    <div className="pong-container">
      <div className="scoreboard">
        <span>{playerScore}</span>
        <span> : </span>
        <span>{aiScore}</span>
      </div>
      <div
        id="pong-area"
        className="pong-area"
        data-testid="pong-area"
        style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}
      >
        {/* Net */}
        <div className="net">
          {Array.from({ length: Math.floor(CANVAS_HEIGHT / 28) }).map((_, i) => (
            <div
              key={i}
              className="net-segment"
              style={{
                top: i * 28,
              }}
            />
          ))}
        </div>
        {/* Player Paddle */}
        <Paddle
          x={PLAYER_X}
          y={playerY}
          width={PADDLE_WIDTH}
          height={PADDLE_HEIGHT}
          color="#0ff"
        />
        {/* AI Paddle */}
        <Paddle
          x={AI_X}
          y={aiY}
          width={PADDLE_WIDTH}
          height={PADDLE_HEIGHT}
          color="#f44"
        />
        {/* Ball */}
        <Ball x={ball.x} y={ball.y} radius={BALL_RADIUS} color="#ff0" />
      </div>
    </div>
  );
}

export default PongGame;
# React Pong Game

A simple Pong game built with React.  
- **Player Paddle:** Controlled by mouse (left paddle)
- **AI Paddle:** Automatically follows the ball (right paddle)
- **Ball:** Bounces and reacts to collisions with paddles and walls
- **Score:** Displayed for both sides

## Features

- Responsive mouse control for player paddle
- Basic AI for opponent paddle
- Collision detection for paddles and walls
- Modular, maintainable React codebase

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/syil/react-pong-game.git
   cd react-pong-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the dev server**
   ```bash
   npm start
   ```

4. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## File Structure

```
src/
  components/
    PongGame.jsx
    Paddle.jsx
    Ball.jsx
    PongGame.css
  App.jsx
  App.css
  index.js
README.md
```

## Customization

- Change paddle/ball colors, sizes, speed, or AI difficulty in `PongGame.jsx`.
- Easily extend with features like sound effects, score limit, or mobile controls.

## License

MIT
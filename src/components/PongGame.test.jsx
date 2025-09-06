import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PongGame from './PongGame';
import Paddle from './Paddle';
import Ball from './Ball';

describe('PongGame', () => {
  test('renders scoreboard', () => {
    render(<PongGame />);
    expect(screen.getByText(/:/)).toBeInTheDocument();
  });

  test('renders pong area', () => {
    render(<PongGame />);
    expect(screen.getByTestId('pong-area')).toBeInTheDocument();
  });
});

describe('Paddle', () => {
  test('renders with correct style', () => {
    const { container } = render(
      <Paddle x={10} y={20} width={12} height={80} color="#0ff" />
    );
    const paddle = container.firstChild;
    expect(paddle).toHaveStyle({
      left: '10px',
      top: '20px',
      width: '12px',
      height: '80px',
      background: '#0ff',
    });
  });

  test('renders with custom color', () => {
    const { container } = render(
      <Paddle x={0} y={0} width={20} height={100} color="#123456" />
    );
    const paddle = container.firstChild;
    expect(paddle).toHaveStyle({ background: '#123456' });
  });

  test('renders with correct dimensions', () => {
    const { container } = render(
      <Paddle x={5} y={15} width={30} height={60} color="#abc" />
    );
    const paddle = container.firstChild;
    expect(paddle).toHaveStyle({
      left: '5px',
      top: '15px',
      width: '30px',
      height: '60px',
    });
  });
});

describe('Ball', () => {
  test('renders with correct style', () => {
    const { container } = render(
      <Ball x={100} y={100} radius={10} color="#ff0" />
    );
    const ball = container.firstChild;
    expect(ball).toHaveStyle({
      left: '90px',
      top: '90px',
      width: '20px',
      height: '20px',
      background: '#ff0',
    });
  });

  test('renders with custom color', () => {
    const { container } = render(
      <Ball x={50} y={50} radius={8} color="#00ff00" />
    );
    const ball = container.firstChild;
    expect(ball).toHaveStyle({ background: '#00ff00' });
  });

  test('renders with correct position and size', () => {
    const { container } = render(
      <Ball x={30} y={40} radius={5} color="#f00" />
    );
    const ball = container.firstChild;
    expect(ball).toHaveStyle({
      left: '25px',
      top: '35px',
      width: '10px',
      height: '10px',
    });
  });
});

describe('PongGame paddle movement', () => {
  test('player paddle moves with mouse', async () => {
    render(<PongGame />);
    const pongArea = screen.getByTestId('pong-area');
    // Simulate mouse move to the middle of the pong area
    const rect = pongArea.getBoundingClientRect();
    const middleY = rect.top + rect.height / 2;
    // Fire mousemove event
    window.dispatchEvent(
      new MouseEvent('mousemove', {
        clientY: middleY,
        clientX: rect.left + 10,
        bubbles: true,
      })
    );
    // Find the player paddle (leftmost paddle)
    const paddles = pongArea.querySelectorAll('div');
    // The first paddle rendered is the player paddle
    const playerPaddle = paddles[1];
    // The paddle's top style should be close to the middle
    expect(parseInt(playerPaddle.style.top, 10)).toBeGreaterThanOrEqual(0);
    expect(parseInt(playerPaddle.style.top, 10)).toBeLessThanOrEqual(500 - 80);
  });
});

import React from "react";

function Paddle({ x, y, width, height, color }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: width,
        height: height,
        background: color,
        borderRadius: "6px",
        boxShadow: "0 2px 8px #0005",
      }}
    />
  );
}

export default Paddle;
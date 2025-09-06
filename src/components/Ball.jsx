import React from "react";

function Ball({ x, y, radius, color }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x - radius,
        top: y - radius,
        width: radius * 2,
        height: radius * 2,
        background: color,
        borderRadius: "50%",
        boxShadow: "0 2px 12px #ff08",
      }}
    />
  );
}

export default Ball;
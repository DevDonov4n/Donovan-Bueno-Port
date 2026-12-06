"use client";
import { useState } from "react";
export default function PolaroidTiltCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });

  return (
    <div
      className="polaroid-scene"
      onMouseMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        setTilt({ x: (0.5 - y) * 13, y: (x - 0.5) * 16, active: true });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0, active: false })}
    >
      <div
        className="polaroid-card"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) rotateZ(-3deg) scale(${tilt.active ? 1.035 : 1})`,
        }}
      >
        <div className="polaroid-photo">
          <img
            src="https://raw.githubusercontent.com/DevDonov4n/Donovan-Bueno-Port/feature/portfolio-nextjs-v2/src/assets/donovanIcon.png"
            alt="Donovan Bueno"
            loading="eager"
          />
        </div>
        <div className="polaroid-caption">
          <strong>Donovan Bueno</strong>
          <small>BUILD · LEARN · EVOLVE</small>
        </div>
        <span className="polaroid-shine" aria-hidden="true" />
      </div>
      <span className="polaroid-note">
        A LITTLE BIT OF ME <i>✳</i>
      </span>
    </div>
  );
}


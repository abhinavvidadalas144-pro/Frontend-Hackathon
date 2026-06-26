import React, { useState, useRef } from 'react';

const Card3D = ({ children, className = '' }) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rotateY = ((mouseX - centerX) / centerX) * 8;
    const rotateX = ((centerY - mouseY) / centerY) * 8;

    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all duration-300 ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
      }}
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: `translateZ(30px)`,
        }}
      >
        {children}
      </div>
      
      {/* Shine effect overlay */}
      <div
        className="absolute inset-0 pointer-events-none rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${rotation.y * 5}% ${rotation.x * 5}%, rgba(255, 255, 255, 0.3) 0%, transparent 80%)`,
          transformStyle: 'preserve-3d',
          transform: `translateZ(50px)`,
        }}
      />
    </div>
  );
};

export default Card3D;

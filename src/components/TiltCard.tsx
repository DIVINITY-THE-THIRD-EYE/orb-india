import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  key?: React.Key;
}

export default function TiltCard({ children, className = "", glowColor = "rgba(6,182,212,0.15)" }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for X & Y rotate angles
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  // Glare / Light reflection positions
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  // Smooth out rotations with physics-based springs
  const springConfig = { damping: 20, stiffness: 150, mass: 0.6 };
  const rX = useSpring(rotateX, springConfig);
  const rY = useSpring(rotateY, springConfig);
  const gX = useSpring(glareX, springConfig);
  const gY = useSpring(glareY, springConfig);
  const gOpacity = useSpring(glareOpacity, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Normalize coordinates (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;

    // Maximum rotation angles (e.g., 10 degrees)
    rotateX.set(-y * 12);
    rotateY.set(x * 12);

    // Glare translation & opacity (0% to 100%)
    glareX.set(((e.clientX - rect.left) / width) * 100);
    glareY.set(((e.clientY - rect.top) / height) * 100);
    glareOpacity.set(0.12);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl transition-all duration-300 ${className}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="w-full h-full rounded-2xl relative"
        style={{
          rotateX: rX,
          rotateY: rY,
          transformStyle: "preserve-3d",
          boxShadow: isHovered 
            ? `0 20px 40px -15px rgba(0,0,0,0.7), 0 0 35px -5px ${glowColor}` 
            : "0 4px 20px -10px rgba(0,0,0,0.5)",
        }}
      >
        {/* Glamour/Glint Radial Reflection Layer */}
        <motion.div
          className="absolute inset-0 pointer-events-none z-10 rounded-2xl"
          style={{
            background: useTransform(
              [gX, gY, gOpacity],
              ([x, y, op]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,${op}) 0%, transparent 60%)`
            ),
          }}
        />

        {/* Ambient Subtle Border Glare Overlay */}
        {isHovered && (
          <div 
            className="absolute inset-0 rounded-2xl pointer-events-none z-10 border border-white/10" 
            style={{ translateZ: 10 }}
          />
        )}

        {/* Real Content Inner wrapper */}
        <div className="w-full h-full relative" style={{ transform: "translateZ(0px)" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

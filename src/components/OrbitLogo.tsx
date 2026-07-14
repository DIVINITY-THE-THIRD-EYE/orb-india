import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "motion/react";

interface OrbitLogoProps {
  interactive?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function OrbitLogo({ interactive = true, size = "md" }: OrbitLogoProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Set up springy motion values for the 3D hover effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-15, 15]), springConfig);
  const translateZ = useSpring(useTransform(mouseX, [-200, 200], [10, -10]), springConfig);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  if (!mounted) return null;

  const sizeClasses = {
    sm: "w-32 h-32 text-xs",
    md: "w-64 h-64 text-sm",
    lg: "w-96 h-96 text-base",
    xl: "w-[450px] h-[450px] text-lg",
  };

  return (
    <div
      className={`relative flex items-center justify-center ${sizeClasses[size]} select-none cursor-pointer transition-all duration-300`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
    >
      {/* 3D Container */}
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        style={{
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Glowing Background Radial Core */}
        <div className="absolute w-1/3 h-1/3 rounded-full bg-cyan-500/20 blur-2xl animate-pulse-slow pointer-events-none" />

        {/* Orbit Swirling Ring 1 (Cyan/Blue gradient ring) */}
        <motion.div
          className="absolute inset-2 rounded-full border border-cyan-500/30 pointer-events-none"
          style={{
            transformStyle: "preserve-3d",
            translateZ: -30,
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 12,
            ease: "linear",
          }}
        >
          {/* Orbital glowing nodes */}
          <div className="absolute top-1/4 left-0 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
          <div className="absolute bottom-1/4 right-0 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
        </motion.div>

        {/* Orbit Swirling Ring 2 (Purple/Violet gradient ring - reverse direction) */}
        <motion.div
          className="absolute inset-6 rounded-full border border-purple-500/20 pointer-events-none"
          style={{
            transformStyle: "preserve-3d",
            translateZ: -15,
            rotateX: 45,
            rotateY: -15,
          }}
          animate={{
            rotate: -360,
          }}
          transition={{
            repeat: Infinity,
            duration: 18,
            ease: "linear",
          }}
        >
          <div className="absolute top-12 right-12 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.8)]" />
          <div className="absolute bottom-12 left-12 w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.6)]" />
        </motion.div>

        {/* Orbit Swirling Ring 3 (Yellow/Orange gradient outer cosmic swirler) */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-dashed border-yellow-500/10 pointer-events-none"
          style={{
            transformStyle: "preserve-3d",
            translateZ: -45,
            rotateX: -30,
            rotateY: 30,
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          <div className="absolute top-1/2 left-0 w-4 h-2 rounded-full bg-yellow-400/80 blur-[2px] shadow-[0_0_10px_rgba(234,179,8,0.8)]" />
        </motion.div>

        {/* Real Dynamic Swirling Color Waves (matching the logo image) */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full opacity-60 animate-orbit-spin-slow" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M20 100C20 55.8172 55.8172 20 100 20C144.183 20 180 55.8172 180 100C180 144.183 144.183 180 100 180"
              stroke="url(#rainbowGradient1)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="12 6 4 6"
            />
            <path
              d="M30 100C30 61.3401 61.3401 30 100 30C138.66 30 170 61.3401 170 100C170 138.66 138.66 170 100 170"
              stroke="url(#rainbowGradient2)"
              strokeWidth="1.5"
              strokeDasharray="20 10"
              className="animate-pulse"
            />
            <defs>
              <linearGradient id="rainbowGradient1" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="35%" stopColor="#3b82f6" />
                <stop offset="70%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#f97316" />
              </linearGradient>
              <linearGradient id="rainbowGradient2" x1="200" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#eab308" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Central Core Text Content Box */}
        <motion.div
          className="relative flex flex-col items-center justify-center text-center p-6 bg-slate-950/80 backdrop-blur-md rounded-full border border-slate-800 shadow-[0_0_50px_rgba(6,182,212,0.15)]"
          style={{
            transformStyle: "preserve-3d",
            translateZ: 30,
            width: "82%",
            height: "82%",
          }}
          animate={{
            scale: isHovered ? 1.03 : 1,
            boxShadow: isHovered 
              ? "0 0 60px rgba(6,182,212,0.25)" 
              : "0 0 50px rgba(6,182,212,0.15)",
          }}
        >
          {/* Logo Brand Name - styled perfectly like the image logo */}
          <div className="flex flex-col items-center justify-center leading-none mt-2">
            <h1 className="font-display font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 uppercase text-3xl sm:text-4xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              Digital
            </h1>
            <h2 className="font-display font-extrabold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400 uppercase text-4xl sm:text-5xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] -mt-1">
              Orbit
            </h2>
          </div>

          {/* Slogan */}
          <p className="text-[10px] sm:text-xs font-mono font-medium text-slate-400 tracking-[0.18em] border-t border-slate-800 pt-2.5 mt-3 px-4 w-3/4 text-center">
            Connect. Accelerate. Innovate.
          </p>

          {/* Location Badge */}
          <div className="mt-3 px-3 py-1 bg-cyan-950/50 border border-cyan-800/60 rounded-full flex items-center gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[9px] font-mono font-semibold tracking-widest text-cyan-300 uppercase">
              India
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

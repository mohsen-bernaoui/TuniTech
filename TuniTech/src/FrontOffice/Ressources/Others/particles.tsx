"use client";
import { useCallback } from "react";
import { motion } from "framer-motion";

export default function Particles({
  className = "",
  quantity = 50,
  ease = 8000,
  refresh = false,
  color = "#ffffff",
}) {
  const random = useCallback(() => Math.floor(Math.random() * 100), []);

  return (
    <div className={`absolute inset-0 ${className}`}>
      {Array.from({ length: quantity }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute block h-0.5 w-0.5 rounded-full"
          style={{ 
            background: color,
            top: `${random()}%`,
            left: `${random()}%`
          }}
          animate={{
            top: `${random()}%`,
            left: `${random()}%`,
            scale: 0.5,
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

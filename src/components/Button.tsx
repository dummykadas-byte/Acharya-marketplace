import React, { useState, MouseEvent } from 'react';
import { motion } from 'motion/react';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag'> {
  variant?: 'primary' | 'secondary' | 'glass';
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  title?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({ variant = 'primary', children, className = '', onClick, ...props }: ButtonProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number; color: string }[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    
    // Choose ripple color based on variant
    const color = variant === 'primary' ? 'rgba(255, 255, 255, 0.4)' : 
                  variant === 'secondary' ? 'rgba(255, 255, 255, 0.3)' : 
                  'rgba(255, 255, 255, 0.2)';

    setRipples((prev) => [...prev, { x, y, id, color }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 400);
    
    if (onClick) onClick(e);
  };

  const baseClass = "relative overflow-hidden font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors duration-300";
  
  const variants = {
    primary: "bg-gradient-to-r from-[#F97316] to-[#FB923C] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_0_15px_rgba(249,115,22,0.4)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_8px_25px_rgba(249,115,22,0.6)]",
    secondary: "bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_15px_rgba(37,99,235,0.3)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_8px_25px_rgba(37,99,235,0.5)]",
    glass: "glass-panel hover:bg-white/10 text-white"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`${baseClass} ${variants[variant]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: r.x,
            top: r.y,
            width: 20,
            height: 20,
            marginTop: -10,
            marginLeft: -10,
            backgroundColor: r.color,
            animation: 'ripple-anim 400ms cubic-bezier(0.25, 1, 0.5, 1) forwards'
          }}
        />
      ))}
    </motion.button>
  );
}

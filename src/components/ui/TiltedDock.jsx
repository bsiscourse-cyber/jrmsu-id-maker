'use client';

import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, BookOpen, UserCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import './TiltedDock.css';

const ROLE_ICONS = {
  student: GraduationCap,
  faculty: BookOpen,
  staff: Briefcase,
  visitor: UserCheck
};

export default function TiltedDock({ items = [], activeId, onSelect }) {
  const [hovered, setHovered] = useState(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = event => {
      if (typeof window === 'undefined' || !window.innerWidth || !window.innerHeight) return;
      setMouse({
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="tilted-dock-anchor">
      <div className="tilted-dock-perspective">
        <motion.div
          role="group"
          aria-label="Select ID type"
          className="tilted-dock-surface"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{
            rotateX: 18,
            rotateY: mouse.x * 10
          }}
          transition={{ type: 'spring', stiffness: 80, damping: 20 }}
        >
          {items.map(item => {
            const IconComponent = ROLE_ICONS[item.iconKey] || GraduationCap;
            const isHovered = hovered === item.id;
            const isActive = activeId === item.id;
            const isDimmed = hovered !== null && !isHovered;

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                aria-label={`${item.label} ID`}
                className={`tilted-dock-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelect?.(item.id)}
                onHoverStart={() => setHovered(item.id)}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => setHovered(item.id)}
                onBlur={() => setHovered(null)}
                animate={{
                  scale: isHovered ? 1.38 : isActive ? 1.08 : 1,
                  z: isHovered ? 120 : isDimmed ? -20 : 0,
                  opacity: isDimmed ? 0.5 : 1
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.div
                  className="tilted-dock-icon-wrap"
                  animate={{
                    rotateX: isHovered ? -10 : 0,
                    rotateY: isHovered ? 10 : 0
                  }}
                  transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                >
                  <IconComponent size={24} strokeWidth={isActive ? 2.15 : 1.75} aria-hidden="true" />
                </motion.div>

                <span className="tilted-dock-indicator" aria-hidden="true" />

                <motion.span
                  className="tilted-dock-label"
                  animate={{
                    opacity: isHovered || isActive ? 1 : 0,
                    y: isHovered || isActive ? 0 : 5
                  }}
                  transition={{ duration: 0.24 }}
                >
                  {item.label}
                </motion.span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
      <p className="tilted-dock-hint">Drag card to swing · Click card to flip · Pick ID type below</p>
    </div>
  );
}

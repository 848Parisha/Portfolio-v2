'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

type StaggerProps = {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionReveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.36, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function MotionStagger({ children, className, delayChildren = 0.08 }: StaggerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.34,
            ease: EASE,
            staggerChildren: 0.07,
            delayChildren
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

export function MotionStaggerItem({ children, className }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.3, ease: EASE }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { animate } from 'framer-motion';

type AnimatedStatProps = {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export function AnimatedStat({ from = 0, to, prefix = '', suffix = '', className }: AnimatedStatProps) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      const node = nodeRef.current;
      if (!node) return;

      const controls = animate(from, to, {
        duration: 2,
        onUpdate(value) {
          // Format number with one decimal place if it's not an integer
          const formattedValue = value.toFixed(value % 1 === 0 ? 0 : 1);
          node.textContent = `${prefix}${formattedValue}${suffix}`;
        },
      });
      return () => controls.stop();
    }
  }, [inView, from, to, prefix, suffix]);

  return (
    <span ref={ref}>
      <span ref={nodeRef} className={className} />
    </span>
  );
}
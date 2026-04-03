/**
 * Counter Component
 * Animated number counter
 */

"use client";

import React from "react";

export interface CounterProps {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

const Counter: React.FC<CounterProps> = ({
  from = 0,
  to,
  duration = 2,
  suffix = "",
  prefix = "",
}) => {
  const [count, setCount] = React.useState(from);

  React.useEffect(() => {
    let isMounted = true;
    const steps = 60;
    const increment = (to - from) / steps;
    let current = from;

    const timer = setInterval(() => {
      current += increment;
      if (current >= to) {
        setCount(to);
        clearInterval(timer);
      } else if (isMounted) {
        setCount(Math.floor(current));
      }
    }, (duration * 1000) / steps);

    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, [from, to, duration]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export { Counter };

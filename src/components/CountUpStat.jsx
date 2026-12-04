import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

/**
 * Parses a configurable metric string such as "200+", "16", "15k+", "12+"
 * into { prefix, target, suffix, decimals } so any value in siteConfig.js animates cleanly.
 */
function parseStatValue(raw) {
  const str = String(raw || '').trim();
  const match = str.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return { prefix: '', target: null, suffix: str, decimals: 0 };
  }
  const [, prefix, numStr, suffix] = match;
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  return {
    prefix,
    target: parseFloat(numStr),
    suffix,
    decimals,
  };
}

export default function CountUpStat({ value, duration = 1600, className = '' }) {
  const { prefix, target, suffix, decimals } = parseStatValue(value);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    if (target === null || !isInView) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayNumber(target);
      return undefined;
    }

    let rafId = null;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeOutExpo curve for crisp slot/countdown settling
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayNumber(target * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayNumber(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [target, duration, isInView]);

  if (target === null) {
    return <span className={className}>{value}</span>;
  }

  const formatted =
    decimals > 0
      ? displayNumber.toFixed(decimals)
      : Math.round(displayNumber).toString();

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 12, scale: 0.94 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.94 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-block tabular-nums ${className}`}
    >
      {prefix}
      {formatted}
      {suffix}
    </motion.span>
  );
}

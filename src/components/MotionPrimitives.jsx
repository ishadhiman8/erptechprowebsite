import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Globe,
  Cpu,
  ShoppingBag,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  Cpu,
  ShoppingBag,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
  ShieldCheck,
};

export function ServiceIcon({ name, className = 'w-6 h-6' }) {
  const Icon = ICON_MAP[name] || Globe;
  return <Icon className={className} />;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  duration = 0.55,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '', stagger = 0.07 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({ target, suffix = '', duration = 1600 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  dark = false,
}) {
  const alignment =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <Reveal className={`flex flex-col max-w-6xl mb-12 lg:mb-16 ${alignment}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 border ${
            dark
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl xl:text-[2.5rem] xl:whitespace-nowrap font-extrabold leading-[1.15] tracking-tight ${
          dark ? 'text-white' : 'text-[#142029]'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={dark ? 'text-emerald-400' : 'text-gradient-emerald'}>
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-4xl text-sm sm:text-base xl:whitespace-nowrap leading-relaxed ${
            dark ? 'text-emerald-100/75' : 'text-[#426053]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Globe,
  Cpu,
  ShoppingBag,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  FileText,
  LayoutTemplate,
  MonitorSmartphone,
  MousePointer2,
  Package,
  RefreshCw,
  Rocket,
  Search,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import TechIcon from './TechIcon';
import { CORE_TECH_GRID, TECH_STACKS } from '../data/siteData';

const ICON_MAP = {
  Globe,
  Cpu,
  ShoppingBag,
  Layers,
  Palette,
  Smartphone,
  TrendingUp,
  ShieldCheck,
  Boxes,
  Code2,
  Database,
  FileText,
  LayoutTemplate,
  MonitorSmartphone,
  Package,
  RefreshCw,
  Search,
  Sparkles,
  Wrench,
  Zap,
};

export function ServiceIcon({ name, className = 'w-6 h-6' }) {
  const Icon = ICON_MAP[name] || Globe;
  return <Icon className={className} />;
}

const REVEAL_VARIANTS = {
  up: { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 20 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } },
};

export function Reveal({
  children,
  className = '',
  delay = 0,
  dir = 'up',
  y,
  duration = 0.65,
}) {
  const variant =
    typeof y === 'number'
      ? { hidden: { opacity: 0, y }, show: { opacity: 1, y: 0 } }
      : REVEAL_VARIANTS[dir] || REVEAL_VARIANTS.up;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.01, margin: '0px 0px 80px 0px' }}
      variants={variant}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({ children, className = '', strength = 0.3 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 260, damping: 18 });
  const springY = useSpring(my, { stiffness: 260, damping: 18 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left - rect.width / 2) * strength);
    my.set((e.clientY - rect.top - rect.height / 2) * strength);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className ? className : 'inline-block'}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-emerald-700 via-emerald-400 to-emerald-600 z-50 pointer-events-none"
    />
  );
}

export function FloatingWhatsApp({ href }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat with ERP Tech Pro on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5"
    >
      <span className="hidden sm:inline-flex px-3 py-1.5 rounded-full bg-[#142029] text-white text-xs font-bold shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
        Chat on WhatsApp
      </span>
      <span className="relative flex items-center justify-center w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-700/35 transition-transform duration-300 group-hover:scale-110">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-emerald-400/50 animate-ping pointer-events-none"
        />
        <svg className="relative w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.04 0 1.21.88 2.38 1 2.54.13.16 1.7 2.72 4.19 3.71 2.07.82 2.49.65 2.94.61.45-.04 1.45-.59 1.65-1.17.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29s-1.45-.72-1.67-.8c-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.07-.13-.55-1.35-.76-1.85-.2-.49-.4-.42-.55-.43h-.48z" />
        </svg>
      </span>
    </motion.a>
  );
}

export function StaggerGrid({ children, className = '', stagger = 0.07 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.01, margin: '0px 0px 80px 0px' }}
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
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({
  children,
  className = '',
  dark = false,
  tiltStrength = 5,
  ...props
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const rotateY = (px - 0.5) * tiltStrength * 2;
    const rotateX = (0.5 - py) * tiltStrength * 2;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = '';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden tilt-emerald ${dark ? 'tilt-emerald-dark' : ''} ${className}`}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3.5px] scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20 ${
          dark
            ? 'bg-gradient-to-r from-emerald-500 via-emerald-300 to-white'
            : 'bg-gradient-to-r from-[#142029] via-emerald-700 to-emerald-400'
        }`}
      />
    </div>
  );
}

export function LogoEmblem({
  size = 'md',
  className = '',
  float = false,
  alt = 'ERP Tech Pro Logo',
}) {
  const sizeClasses = {
    sm: 'w-11 h-11',
    md: 'w-14 h-14',
    xl: 'w-36 h-36 sm:w-40 sm:h-40 lg:w-45 lg:h-45',
  };

  const ringInset = size === 'xl' ? '-inset-2.5' : '-inset-1.5';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 group ${
        float ? 'animate-seal-float' : ''
      } ${className}`}
    >
      {/* Pulsing circuit glow matching logo green */}
      <span
        aria-hidden="true"
        className={`absolute ${ringInset} rounded-full bg-emerald-400/25 blur-md animate-glow-pulse pointer-events-none`}
      />
      {/* Rotating dual orbital circuit ring matching logo circular frame */}
      <span
        aria-hidden="true"
        className={`absolute ${ringInset} rounded-full border border-dashed border-emerald-400/65 animate-orbit pointer-events-none`}
      />
      {size === 'xl' && (
        <span
          aria-hidden="true"
          className="absolute -inset-4 rounded-full border border-emerald-500/25 animate-orbit-slow-reverse pointer-events-none"
        />
      )}
      <img
        src="/logo.png"
        alt={alt}
        className={`relative ${sizeClasses[size] || sizeClasses.md} aspect-square rounded-full object-cover ring-2 ring-emerald-400/60 shadow-lg shadow-emerald-600/20 bg-[#243442] transition-transform duration-300 group-hover:scale-105`}
      />
    </div>
  );
}

export function AuroraBackdrop({ dark = false }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className={`absolute -top-24 -left-20 w-80 h-80 rounded-full blur-3xl animate-aurora-1 ${
          dark ? 'bg-emerald-400/20' : 'bg-emerald-300/30'
        }`}
      />
      <div
        className={`absolute top-1/3 -right-24 w-96 h-96 rounded-full blur-3xl animate-aurora-2 ${
          dark ? 'bg-emerald-500/15' : 'bg-emerald-200/35'
        }`}
      />
    </div>
  );
}

const CODE_LINES = [
  [
    { type: 'comment', text: '// ERP Tech Pro — www.gurudesi.com' },
  ],
  [
    { type: 'keyword', text: 'const ' },
    { type: 'var', text: 'erpTechPro ' },
    { type: 'plain', text: '= {' },
  ],
  [
    { type: 'plain', text: '  brand: ' },
    { type: 'string', text: "'ERP Tech Pro'" },
    { type: 'plain', text: ',' },
  ],
  [
    { type: 'plain', text: '  services: [' },
    { type: 'string', text: "'Website Design'" },
    { type: 'plain', text: ', ' },
    { type: 'string', text: "'Software'" },
    { type: 'plain', text: '],' },
  ],
  [
    { type: 'plain', text: '  growth: [' },
    { type: 'string', text: "'Website SEO'" },
    { type: 'plain', text: ', ' },
    { type: 'string', text: "'App Development'" },
    { type: 'plain', text: '],' },
  ],
  [
    { type: 'plain', text: '  offices: [' },
    { type: 'string', text: "'Roorkee'" },
    { type: 'plain', text: ', ' },
    { type: 'string', text: "'Saharanpur'" },
    { type: 'plain', text: '],' },
  ],
  [
    { type: 'plain', text: '  status: ' },
    { type: 'func', text: 'deployLive' },
    { type: 'plain', text: '(' },
    { type: 'num', text: '99' },
    { type: 'plain', text: '),' },
  ],
  [{ type: 'plain', text: '};' }],
];

const TOKEN_COLORS = {
  comment: 'text-emerald-300/55 italic',
  keyword: 'text-emerald-300 font-semibold',
  var: 'text-sky-300',
  string: 'text-emerald-200',
  func: 'text-amber-300',
  num: 'text-emerald-400 font-bold',
  plain: 'text-emerald-50/90',
};

const { indexedLines: INDEXED_CODE_LINES, totalChars: TOTAL_CODE_CHARS } = (() => {
  let cursor = 0;
  const indexedLines = CODE_LINES.map((line) => {
    const lineStart = cursor;
    const tokens = line.map((tok) => {
      const start = cursor;
      cursor += tok.text.length;
      return { ...tok, start, end: cursor };
    });
    return { tokens, start: lineStart, end: cursor };
  });
  return { indexedLines, totalChars: cursor };
})();

export function LiveCodeShowcase() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= TOTAL_CODE_CHARS) {
          clearInterval(timer);
          return prev;
        }
        return prev + 2;
      });
    }, 24);
    return () => clearInterval(timer);
  }, [inView]);

  const progress = TOTAL_CODE_CHARS > 0 ? typedChars / TOTAL_CODE_CHARS : 0;
  const activeIdx = INDEXED_CODE_LINES.findIndex((line) => typedChars < line.end);
  const activeLine = activeIdx === -1 ? INDEXED_CODE_LINES.length - 1 : activeIdx;

  return (
    <div ref={containerRef} className="relative pb-10 sm:pb-6 sm:pr-6">
      {/* macOS-Style Code Editor */}
      <div className="rounded-3xl bg-[#142029] border border-emerald-400/20 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 bg-[#1b2b36] border-b border-white/10">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          <span className="ml-3 text-xs font-mono text-emerald-100/60">erp-tech-pro.js</span>
        </div>

        <pre className="p-5 sm:p-6 min-h-[250px] font-mono text-xs sm:text-[13px] leading-[1.85] overflow-x-auto">
          {INDEXED_CODE_LINES.map((line, lineIdx) => (
            <div key={lineIdx} className="whitespace-pre min-h-[1.85em]">
              <span className="inline-block w-6 text-emerald-200/25 select-none">
                {lineIdx + 1}
              </span>
              {line.tokens.map((tok, tokIdx) => {
                if (typedChars <= tok.start) return null;
                const slice = tok.text.slice(0, typedChars - tok.start);
                return (
                  <span key={tokIdx} className={TOKEN_COLORS[tok.type] || TOKEN_COLORS.plain}>
                    {slice}
                  </span>
                );
              })}
              {lineIdx === activeLine && (
                <span className="inline-block w-2 h-4 bg-emerald-400 align-middle ml-0.5 animate-caret" />
              )}
            </div>
          ))}
        </pre>
      </div>

      {/* Overlapping Floating Live Preview Card */}
      <div className="animate-bob relative sm:absolute sm:right-0 sm:bottom-0 mt-4 sm:mt-0 w-full sm:w-56 rounded-2xl bg-white border border-emerald-200 p-3.5 shadow-2xl space-y-2.5">
        <motion.div
          animate={{ opacity: progress >= 1 ? 1 : 0, scale: progress >= 1 ? 1 : 0.6 }}
          className="absolute -top-3 -right-2 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold shadow-md shadow-emerald-600/30"
        >
          ● Live Build
        </motion.div>

        <motion.div animate={{ opacity: progress > 0.15 ? 1 : 0.2 }} className="flex gap-1.5">
          <span className="h-1.5 w-8 rounded-full bg-emerald-600" />
          <span className="h-1.5 flex-1 rounded-full bg-emerald-100" />
          <span className="h-1.5 flex-1 rounded-full bg-emerald-100" />
        </motion.div>

        <motion.div
          animate={{ opacity: progress > 0.35 ? 1 : 0.15, scale: progress > 0.35 ? 1 : 0.94 }}
          className="rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-500 p-3 space-y-1.5"
        >
          <div className="h-2 w-4/5 rounded bg-white/90" />
          <div className="h-1.5 w-3/5 rounded bg-white/60" />
          <div className="h-3.5 w-12 rounded-full bg-white mt-1" />
        </motion.div>

        <div className="grid grid-cols-3 gap-1.5">
          {[0.55, 0.72, 0.88].map((threshold, idx) => (
            <motion.div
              key={idx}
              animate={{
                opacity: progress > threshold ? 1 : 0.15,
                y: progress > threshold ? 0 : 8,
              }}
              className="h-9 rounded-lg bg-[#F5FBF7] border border-emerald-100"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SpinBadge({ onClick, text = 'START A PROJECT • ERP TECH PRO • ' }) {
  const chars = Array.from(text);
  const step = 360 / chars.length;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Start a project with ERP Tech Pro"
      className="group relative w-36 h-36 rounded-full bg-emerald-400 hover:bg-white text-[#142029] flex items-center justify-center shadow-2xl shadow-emerald-400/25 transition-all duration-500 hover:scale-110 cursor-pointer shrink-0"
    >
      <span
        aria-hidden="true"
        className="absolute inset-2.5 animate-orbit pointer-events-none select-none"
      >
        {chars.map((char, idx) => (
          <span
            key={idx}
            style={{ transform: `rotate(${idx * step}deg)` }}
            className="absolute left-1/2 top-0 h-1/2 origin-bottom text-[9.5px] font-extrabold uppercase tracking-wider -ml-1"
          >
            {char}
          </span>
        ))}
      </span>
      <span className="w-12 h-12 rounded-full bg-[#142029] text-emerald-300 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
        <ArrowUpRight className="w-5 h-5" />
      </span>
    </button>
  );
}

const HERO_LAPTOP_LINES = [
  [
    { type: 'plain', text: '<' },
    { type: 'tag', text: 'Navbar ' },
    { type: 'attr', text: 'logo' },
    { type: 'plain', text: '=' },
    { type: 'string', text: '"ERP Tech Pro"' },
    { type: 'plain', text: ' />' },
  ],
  [
    { type: 'plain', text: '<' },
    { type: 'tag', text: 'Hero ' },
    { type: 'attr', text: 'title' },
    { type: 'plain', text: '=' },
    { type: 'string', text: '"Innovation"' },
    { type: 'plain', text: ' />' },
  ],
  [
    { type: 'plain', text: '<' },
    { type: 'tag', text: 'Services ' },
    { type: 'attr', text: 'count' },
    { type: 'plain', text: '={' },
    { type: 'num', text: '4' },
    { type: 'plain', text: '} />' },
  ],
  [
    { type: 'plain', text: '<' },
    { type: 'tag', text: 'WebsiteSEO ' },
    { type: 'attr', text: 'rank' },
    { type: 'plain', text: '={' },
    { type: 'num', text: '1' },
    { type: 'plain', text: '} />' },
  ],
  [
    { type: 'plain', text: '<' },
    { type: 'tag', text: 'AppDev ' },
    { type: 'attr', text: 'status' },
    { type: 'plain', text: '=' },
    { type: 'string', text: '"Live"' },
    { type: 'plain', text: ' />' },
  ],
];

const HERO_CODE_COLORS = {
  tag: 'text-emerald-300 font-semibold',
  attr: 'text-sky-300',
  string: 'text-amber-200',
  num: 'text-emerald-400 font-bold',
  plain: 'text-emerald-50/85',
};

const { indexedLines: INDEXED_HERO_LINES, totalChars: TOTAL_HERO_CHARS } = (() => {
  let cursor = 0;
  const indexedLines = HERO_LAPTOP_LINES.map((line) => {
    const start = cursor;
    const tokens = line.map((tok) => {
      const tokStart = cursor;
      cursor += tok.text.length;
      return { ...tok, start: tokStart, end: cursor };
    });
    return { tokens, start, end: cursor };
  });
  return { indexedLines, totalChars: cursor };
})();

const OUTER_ORBIT_TECH = [
  { name: 'React.js', angle: 35 },
  { name: 'Flutter', angle: 120 },
  { name: 'Node.js', angle: 215 },
  { name: 'MySQL', angle: 300 },
];

const INNER_ORBIT_TECH = [
  { name: 'Tailwind CSS', angle: 80 },
  { name: 'Java', angle: 195 },
  { name: 'Firebase', angle: 315 },
];

export function HeroLaptopOrbit() {
  const [typedChars, setTypedChars] = useState(0);

  useEffect(() => {
    let pauseCounter = 0;
    const timer = setInterval(() => {
      setTypedChars((prev) => {
        if (prev >= TOTAL_HERO_CHARS) {
          pauseCounter += 1;
          if (pauseCounter > 42) {
            pauseCounter = 0;
            return 0;
          }
          return prev;
        }
        return prev + 1;
      });
    }, 55);
    return () => clearInterval(timer);
  }, []);

  const lineIndexRaw = INDEXED_HERO_LINES.findIndex((l) => typedChars < l.end);
  const completedLines = lineIndexRaw === -1 ? INDEXED_HERO_LINES.length : lineIndexRaw;
  const activeLine = lineIndexRaw === -1 ? INDEXED_HERO_LINES.length - 1 : lineIndexRaw;

  return (
    <div className="relative w-full h-[330px] sm:h-[430px] lg:h-[460px] flex items-center justify-center pt-8 sm:pt-10 select-none">
      {/* Pulsing Emerald Glow Core */}
      <span
        aria-hidden="true"
        className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-emerald-400/20 blur-3xl animate-glow-pulse pointer-events-none"
      />

      {/* Outer Orbit Ring (Clockwise 44s, Upright Counter-Rotated Tech Icons) */}
      <div
        aria-hidden="true"
        className="animate-orbit-44 absolute w-[275px] h-[275px] sm:w-[390px] sm:h-[390px] lg:w-[410px] lg:h-[410px] xl:w-[440px] xl:h-[440px] rounded-full border border-dashed border-emerald-400/45 pointer-events-none"
      >
        {OUTER_ORBIT_TECH.map((item) => {
          const rad = (item.angle * Math.PI) / 180;
          const xPct = 50 + 50 * Math.cos(rad);
          const yPct = 50 + 50 * Math.sin(rad);
          return (
            <div
              key={item.name}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <div className="animate-orbit-44-counter w-8 h-8 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-white border border-emerald-200 shadow-lg shadow-emerald-900/10 flex items-center justify-center">
                <TechIcon name={item.name} className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Inner Orbit Ring (Counter-Clockwise 32s) */}
      <div
        aria-hidden="true"
        className="animate-orbit-32-rev absolute w-[205px] h-[205px] sm:w-[290px] sm:h-[290px] lg:w-[300px] lg:h-[300px] xl:w-[325px] xl:h-[325px] rounded-full border border-dashed border-emerald-500/35 pointer-events-none"
      >
        {INNER_ORBIT_TECH.map((item) => {
          const rad = (item.angle * Math.PI) / 180;
          const xPct = 50 + 50 * Math.cos(rad);
          const yPct = 50 + 50 * Math.sin(rad);
          return (
            <div
              key={item.name}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <div className="animate-orbit-32-counter w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-white border border-emerald-200 shadow-md shadow-emerald-900/10 flex items-center justify-center">
                <TechIcon name={item.name} className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Central MacBook-Style Split Live Preview Laptop */}
      <div className="relative z-10 mt-6 w-[285px] sm:w-[355px] xl:w-[395px] max-w-full">
        <div className="rounded-t-2xl bg-[#142029] border-2 border-[#263847] shadow-2xl overflow-hidden">
          {/* Top Chrome Bar */}
          <div className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 bg-[#1c2b36] border-b border-white/10">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-400" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-300" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 text-[9px] sm:text-[10px] font-mono text-emerald-100/65">
              App.jsx — live preview
            </span>
          </div>

          {/* Split Screen: Typing Editor Left + Live Preview Right */}
          <div className="grid grid-cols-2 h-[165px] sm:h-[205px]">
            {/* Left: Typing Code */}
            <pre className="bg-[#0f1921] p-2 sm:p-3 font-mono text-[7.5px] sm:text-[9.5px] leading-[1.85] sm:leading-[1.9] overflow-hidden border-r border-white/10">
              {INDEXED_HERO_LINES.map((line, idx) => (
                <div key={idx} className="whitespace-pre truncate min-h-[1.9em]">
                  <span className="inline-block w-3.5 text-emerald-200/30 select-none">
                    {idx + 1}
                  </span>
                  {line.tokens.map((tok, tIdx) => {
                    if (typedChars <= tok.start) return null;
                    return (
                      <span
                        key={tIdx}
                        className={HERO_CODE_COLORS[tok.type] || HERO_CODE_COLORS.plain}
                      >
                        {tok.text.slice(0, typedChars - tok.start)}
                      </span>
                    );
                  })}
                  {idx === activeLine && typedChars < TOTAL_HERO_CHARS && (
                    <span className="inline-block w-1.5 h-3 bg-emerald-400 align-middle ml-0.5 animate-caret" />
                  )}
                </div>
              ))}
            </pre>

            {/* Right: Synchronized White Live Preview Canvas */}
            <div className="relative bg-white p-2.5 flex flex-col justify-between overflow-hidden">
              {/* Preview Nav */}
              <motion.div
                animate={{ opacity: completedLines >= 1 ? 1 : 0.15 }}
                className="flex items-center justify-between gap-1"
              >
                <span className="h-1.5 w-8 rounded-full bg-emerald-600" />
                <div className="flex gap-1">
                  <span className="h-1.5 w-3 rounded-full bg-emerald-100" />
                  <span className="h-1.5 w-3 rounded-full bg-emerald-100" />
                  <span className="h-1.5 w-3 rounded-full bg-emerald-100" />
                </div>
              </motion.div>

              {/* Preview Hero */}
              <motion.div
                animate={{
                  opacity: completedLines >= 2 ? 1 : 0.12,
                  scale: completedLines >= 2 ? 1 : 0.94,
                }}
                className="rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-500 p-2 space-y-1"
              >
                <div className="h-1.5 w-4/5 rounded bg-white/95" />
                <div className="h-1 w-3/5 rounded bg-white/60" />
                <div className="h-2.5 w-9 rounded-full bg-white mt-1" />
              </motion.div>

              {/* Preview Animated Growth Chart */}
              <div className="flex items-end gap-1 h-8 px-1">
                {[42, 72, 56, 92, 68, 100].map((h, bIdx) => (
                  <motion.span
                    key={bIdx}
                    animate={{
                      height: completedLines >= 3 ? `${h}%` : '15%',
                      opacity: completedLines >= 3 ? 1 : 0.2,
                    }}
                    transition={{ duration: 0.45, delay: bIdx * 0.05 }}
                    className="flex-1 rounded-t bg-gradient-to-t from-emerald-600 to-emerald-400"
                  />
                ))}
              </div>

              {/* Preview Bottom Service Cards */}
              <div className="grid grid-cols-3 gap-1">
                {[0, 1, 2].map((c) => (
                  <motion.span
                    key={c}
                    animate={{
                      opacity: completedLines >= 4 ? 1 : 0.15,
                      y: completedLines >= 4 ? 0 : 6,
                    }}
                    className="h-5 rounded bg-[#F5FBF7] border border-emerald-100"
                  />
                ))}
              </div>

              {/* Live Toast */}
              <AnimatePresence>
                {completedLines >= 5 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#142029] text-emerald-300 text-[9px] font-bold shadow-md"
                  >
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                    Live
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Laptop Keyboard Lip */}
        <div className="mx-auto w-[104%] -ml-[2%] sm:w-[106%] sm:-ml-[3%] h-2.5 sm:h-3 rounded-b-xl bg-gradient-to-b from-[#cfd9d3] to-[#98a9a0] shadow-lg flex justify-center">
          <span className="w-12 sm:w-16 h-1 rounded-b-md bg-[#75877e]" />
        </div>
      </div>

      {/* 3 Bobbing Glass Metric Chips (Matching ERP Tech Pro Data & Green/White Theme) */}
      <div className="animate-bob absolute top-0 left-0 sm:left-3 z-20 rounded-xl sm:rounded-2xl bg-white border border-emerald-200 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 shadow-xl flex items-center gap-2 sm:gap-2.5">
        <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
          <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[10.5px] sm:text-xs font-extrabold text-[#142029]">Website SEO</p>
          <p className="text-[9px] sm:text-[10px] text-[#557365]">Google Page-1</p>
        </div>
      </div>

      <div className="animate-bob-delayed absolute top-6 sm:top-10 right-0 z-20 rounded-xl sm:rounded-2xl bg-white border border-emerald-200 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 shadow-xl flex items-center gap-2 sm:gap-2.5">
        <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[10.5px] sm:text-xs font-extrabold text-[#142029]">99%</p>
          <p className="text-[9px] sm:text-[10px] text-[#557365]">Client Satisfaction</p>
        </div>
      </div>

      <div className="animate-bob absolute bottom-0 right-1 sm:right-4 z-20 rounded-xl sm:rounded-2xl bg-white border border-emerald-200 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 shadow-xl flex items-center gap-2 sm:gap-2.5">
        <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
          <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[10.5px] sm:text-xs font-extrabold text-[#142029]">50+</p>
          <p className="text-[9px] sm:text-[10px] text-[#557365]">Websites &amp; Apps</p>
        </div>
      </div>
    </div>
  );
}

export function AnimatedCounter({
  target,
  suffix = '',
  duration = 1600,
  suffixClassName = 'text-emerald-600',
}) {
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
      {suffix && <em className={`not-italic ml-0.5 ${suffixClassName}`}>{suffix}</em>}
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
  const titleWords = String(title || '').split(' ').filter(Boolean);

  return (
    <div className={`flex flex-col max-w-6xl mb-9 lg:mb-12 ${alignment}`}>
      {eyebrow && (
        <Reveal delay={0.02} duration={0.45}>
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
        </Reveal>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl xl:text-[2.5rem] xl:whitespace-nowrap font-extrabold leading-[1.15] tracking-tight ${
          dark ? 'text-white' : 'text-[#142029]'
        }`}
      >
        {titleWords.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.045, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block mr-[0.26em]"
          >
            {word}
          </motion.span>
        ))}
        {highlight && (
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: titleWords.length * 0.045,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`inline-block ${dark ? 'text-emerald-400' : 'text-gradient-emerald'}`}
          >
            {highlight}
          </motion.span>
        )}
      </h2>
      {description && (
        <Reveal delay={0.14} y={14}>
          <p
            className={`mt-4 max-w-4xl text-sm sm:text-base xl:whitespace-nowrap leading-relaxed ${
              dark ? 'text-emerald-100/75' : 'text-[#426053]'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

const BLOG_VISUAL_TAGS = {
  'best-website-design-company-roorkee': 'Roorkee • Mobile-First UI',
  'responsive-website-design-trends': 'Conversion UI • Fast UX',
  'why-businesses-need-custom-software-roorkee': 'Automation & Reports',
  'cloud-software-benefits-roorkee-saharanpur': 'Encrypted Cloud Sync',
  'api-driven-software-integration': 'REST API • MySQL Architecture',
  'top-website-seo-strategies-saharanpur': 'Saharanpur & Roorkee #1',
  'how-to-rank-on-google-first-page': 'Google Page-1 • Vitals 99',
  'mobile-application-development-guide': 'Android & iOS • Cloud Push',
  'progressive-web-apps-vs-mobile-apps': 'React Web • Native Apps',
};

export function BlogAnimatedVisual({ post }) {
  const tag = BLOG_VISUAL_TAGS[post?.id] || post?.category;
  const category = post?.category;

  if (category === 'Website Design') {
    return (
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#F3FAEB] via-white to-[#E7F6D5] select-none">
        <div className="absolute inset-0 bg-grid-emerald opacity-50 pointer-events-none" />
        <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-emerald-300/35 blur-2xl animate-aurora-1 pointer-events-none" />

        <div className="relative z-10 h-full w-full flex items-center justify-center px-5 pt-7 pb-3 transition-transform duration-500 group-hover:scale-[1.04]">
          {/* Animated Desktop UI Mockup */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[74%] rounded-xl bg-white border border-emerald-200 shadow-lg p-2.5 space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-[#8CC63F]" />
                <span className="w-2.5 h-2.5 rounded bg-[#599318]" />
                <span className="w-2.5 h-2.5 rounded bg-[#142029]" />
              </div>
            </div>

            <div className="rounded-lg bg-gradient-to-r from-[#8CC63F] to-[#599318] p-2 text-white">
              <motion.div
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="h-1.5 w-2/3 rounded-full bg-white/95"
              />
              <div className="mt-1 h-1 w-1/2 rounded-full bg-white/70" />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((bar) => (
                <motion.div
                  key={bar}
                  animate={{ opacity: [0.65, 1, 0.65], y: [0, -2, 0] }}
                  transition={{ duration: 2.4, delay: bar * 0.25, repeat: Infinity }}
                  className="rounded-md bg-emerald-50 border border-emerald-100 p-1.5 space-y-1"
                >
                  <div className="w-3 h-3 rounded bg-emerald-400/50" />
                  <div className="h-1 w-full rounded bg-emerald-200" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Floating Responsive Mobile Preview */}
          <motion.div
            animate={{ y: [-4, 5, -4] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            className="-ml-5 mt-6 w-14 rounded-xl bg-[#142029] p-1.5 border border-emerald-400/40 shadow-xl space-y-1"
          >
            <div className="h-5 rounded bg-gradient-to-br from-[#8CC63F] to-[#599318]" />
            <div className="h-1 w-4/5 rounded bg-white/70" />
            <div className="h-1 w-3/5 rounded bg-white/40" />
          </motion.div>

          {/* Live Gliding Cursor */}
          <motion.div
            animate={{ x: [12, -18, 6, 12], y: [-6, 10, -14, -6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-12 bottom-10 pointer-events-none text-[#142029]"
          >
            <MousePointer2 className="w-4 h-4 fill-emerald-500 text-white drop-shadow" />
          </motion.div>
        </div>

        <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-emerald-600/95 text-white text-[11px] font-bold shadow-sm">
          {post.category}
        </span>
        <span className="absolute bottom-2.5 right-3 z-20 px-2.5 py-0.5 rounded-full bg-white/95 border border-emerald-200 text-[10px] font-bold text-emerald-800 shadow-xs">
          {tag}
        </span>
      </div>
    );
  }

  if (category === 'Software Development') {
    return (
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#142029] via-[#1b2f24] to-[#111c24] select-none">
        <div className="absolute inset-0 bg-grid-emerald-dark opacity-50 pointer-events-none" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 h-full w-full flex items-center justify-center gap-3 px-4 pt-6 pb-3 transition-transform duration-500 group-hover:scale-[1.04]">
          {/* Left Database Node */}
          <motion.div
            animate={{ y: [-3, 4, -3] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 rounded-xl bg-[#1a2b36]/95 border border-emerald-400/35 px-2.5 py-2 shadow-lg"
          >
            <Database className="w-4 h-4 text-emerald-400" />
            <span className="text-[9px] font-mono font-bold text-emerald-100">MySQL</span>
          </motion.div>

          {/* Animated Data Connector */}
          <svg className="w-6 h-4 shrink-0 overflow-visible" viewBox="0 0 24 8">
            <motion.line
              x1="0"
              y1="4"
              x2="24"
              y2="4"
              stroke="#8CC63F"
              strokeWidth="2"
              strokeDasharray="4 4"
              animate={{ strokeDashoffset: [0, -16] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
          </svg>

          {/* Center Animated ERP Dashboard Core */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-36 rounded-xl bg-[#192832]/95 border border-emerald-400/45 p-2.5 shadow-2xl space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-[9px] font-mono font-bold text-emerald-300">
                <Cpu className="w-3 h-3" />
                CORE API
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <div className="h-10 flex items-end justify-between gap-1.5 px-1">
              {[0.55, 0.9, 0.7, 1, 0.65].map((h, barIdx) => (
                <motion.span
                  key={barIdx}
                  animate={{ scaleY: [h * 0.55, h, h * 0.65, h * 0.55] }}
                  transition={{ duration: 2.2, delay: barIdx * 0.18, repeat: Infinity }}
                  style={{ originY: 1, height: '100%' }}
                  className="w-full rounded-t bg-gradient-to-t from-emerald-600 to-[#8CC63F]"
                />
              ))}
            </div>
          </motion.div>

          {/* Animated Data Connector */}
          <svg className="w-6 h-4 shrink-0 overflow-visible" viewBox="0 0 24 8">
            <motion.line
              x1="0"
              y1="4"
              x2="24"
              y2="4"
              stroke="#8CC63F"
              strokeWidth="2"
              strokeDasharray="4 4"
              animate={{ strokeDashoffset: [0, -16] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
          </svg>

          {/* Right Cloud Node */}
          <motion.div
            animate={{ y: [4, -3, 4] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 rounded-xl bg-[#1a2b36]/95 border border-emerald-400/35 px-2.5 py-2 shadow-lg"
          >
            <Cloud className="w-4 h-4 text-emerald-400" />
            <span className="text-[9px] font-mono font-bold text-emerald-100">Cloud</span>
          </motion.div>
        </div>

        <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-emerald-600/95 text-white text-[11px] font-bold shadow-sm">
          {post.category}
        </span>
        <span className="absolute bottom-2.5 right-3 z-20 px-2.5 py-0.5 rounded-full bg-[#142029]/90 border border-emerald-400/35 text-[10px] font-bold text-emerald-300 shadow-xs">
          {tag}
        </span>
      </div>
    );
  }

  if (category === 'Website SEO') {
    return (
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#F5FBEE] via-white to-[#E7F6D5] select-none">
        <div className="absolute inset-0 bg-grid-emerald opacity-50 pointer-events-none" />
        <div className="absolute -left-6 bottom-0 w-36 h-36 rounded-full bg-emerald-300/30 blur-2xl animate-aurora-2 pointer-events-none" />

        <div className="relative z-10 h-full w-full flex items-center justify-center gap-3 px-5 pt-7 pb-3 transition-transform duration-500 group-hover:scale-[1.04]">
          {/* Animated Google SERP Cards */}
          <div className="w-[46%] space-y-1.5 relative">
            <motion.div
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-lg bg-white border border-emerald-300 shadow-md p-2 flex items-center gap-2"
            >
              <span className="px-1.5 py-0.5 rounded bg-gradient-to-r from-[#8CC63F] to-[#599318] text-white text-[9px] font-extrabold">
                #1
              </span>
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-full rounded bg-emerald-600/80" />
                <div className="h-1 w-2/3 rounded bg-emerald-200" />
              </div>
            </motion.div>
            {[0, 1].map((row) => (
              <div
                key={row}
                className="rounded-lg bg-white/80 border border-emerald-100 p-1.5 space-y-1 opacity-75"
              >
                <div className="h-1 w-4/5 rounded bg-slate-300" />
                <div className="h-1 w-1/2 rounded bg-slate-200" />
              </div>
            ))}

            {/* Animated Scanning Magnifier */}
            <motion.div
              animate={{ x: [0, 18, 4, 0], y: [-6, 14, 2, -6] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-2 top-1 w-7 h-7 rounded-full bg-[#142029] text-emerald-400 border-2 border-white shadow-lg flex items-center justify-center"
            >
              <Search className="w-3.5 h-3.5" />
            </motion.div>
          </div>

          {/* Animated SEO Growth Curve & Vitals Gauge */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-[46%] rounded-xl bg-white border border-emerald-200 shadow-lg p-2.5 relative"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] font-extrabold text-emerald-700 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +240%
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-extrabold">
                99/100
              </span>
            </div>
            <svg viewBox="0 0 110 46" className="w-full h-11 overflow-visible">
              <defs>
                <linearGradient id="seoAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8CC63F" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#8CC63F" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M4 40 L28 32 L52 35 L76 19 L104 6 L104 44 L4 44 Z"
                fill="url(#seoAreaGrad)"
              />
              <motion.path
                d="M4 40 L28 32 L52 35 L76 19 L104 6"
                fill="none"
                stroke="#599318"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0.25 }}
                animate={{ pathLength: [0.3, 1, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.circle
                cx="104"
                cy="6"
                r="4"
                fill="#8CC63F"
                stroke="#ffffff"
                strokeWidth="2"
                animate={{ scale: [0.9, 1.35, 0.9] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
            </svg>
          </motion.div>
        </div>

        <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-emerald-600/95 text-white text-[11px] font-bold shadow-sm">
          {post.category}
        </span>
        <span className="absolute bottom-2.5 right-3 z-20 px-2.5 py-0.5 rounded-full bg-white/95 border border-emerald-200 text-[10px] font-bold text-emerald-800 shadow-xs">
          {tag}
        </span>
      </div>
    );
  }

  /* Application Development (default 4th category) */
  return (
    <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[#162723] via-[#142029] to-[#1e3523] select-none">
      <div className="absolute inset-0 bg-grid-emerald-dark opacity-50 pointer-events-none" />
      <div className="absolute right-6 top-6 w-32 h-32 rounded-full bg-emerald-400/20 blur-2xl animate-aurora-1 pointer-events-none" />

      <div className="relative z-10 h-full w-full flex items-center justify-center gap-3 px-4 pt-6 pb-3 transition-transform duration-500 group-hover:scale-[1.04]">
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-xl bg-white/10 backdrop-blur-md border border-emerald-400/30 px-2.5 py-1.5 text-[10px] font-bold text-emerald-200"
        >
          iOS &amp; Android
        </motion.div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-24 rounded-2xl bg-white border-2 border-emerald-400/60 p-2 shadow-2xl space-y-1.5"
        >
          <div className="w-6 h-1 rounded-full bg-slate-300 mx-auto" />
          <div className="rounded-lg bg-gradient-to-br from-[#8CC63F] to-[#599318] p-1.5 text-white flex items-center justify-between">
            <Smartphone className="w-3 h-3" />
            <span className="text-[8px] font-extrabold">Live App</span>
          </div>
          {[0, 1].map((item) => (
            <motion.div
              key={item}
              animate={{ opacity: [0.6, 1, 0.6], x: [0, 2, 0] }}
              transition={{ duration: 2.2, delay: item * 0.35, repeat: Infinity }}
              className="rounded bg-emerald-50 border border-emerald-100 p-1 flex items-center gap-1"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <div className="h-1 flex-1 rounded bg-emerald-300" />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="rounded-xl bg-white/10 backdrop-blur-md border border-emerald-400/30 px-2.5 py-1.5 text-[10px] font-bold text-emerald-200"
        >
          Cloud Push ✓
        </motion.div>
      </div>

      <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-emerald-600/95 text-white text-[11px] font-bold shadow-sm">
        {post.category}
      </span>
      <span className="absolute bottom-2.5 right-3 z-20 px-2.5 py-0.5 rounded-full bg-[#142029]/90 border border-emerald-400/35 text-[10px] font-bold text-emerald-300 shadow-xs">
        {tag}
      </span>
    </div>
  );
}

export function SiteScrollViewport({
  project,
  large = false,
  showCategoryBadge = true,
  className = '',
}) {
  const previewRef = useRef(null);
  const imgRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const [isTall, setIsTall] = useState(true);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsTall(img.naturalHeight > img.naturalWidth);
    }
  }, [project.image]);

  const handlePreviewMouseMove = (e) => {
    const el = previewRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const PreviewWrapper = project.liveUrl ? 'a' : 'div';
  const previewWrapperProps = project.liveUrl
    ? {
        href: project.liveUrl,
        target: '_blank',
        rel: 'noreferrer',
        'aria-label': `Visit ${project.title} live website`,
      }
    : {};

  return (
    <PreviewWrapper
      {...previewWrapperProps}
      ref={previewRef}
      onMouseEnter={handlePreviewMouseMove}
      onMouseMove={handlePreviewMouseMove}
      onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className={`pf-fullpage-track ${large ? 'pf-fullpage-track--lg' : ''} block cursor-pointer ${className}`}
    >
      <img
        ref={imgRef}
        src={project.image}
        alt={project.title}
        onLoad={(e) => {
          const { naturalWidth, naturalHeight } = e.currentTarget;
          setIsTall(naturalHeight > naturalWidth);
        }}
        className={isTall ? 'pf-fullpage-img' : 'pf-wide-img'}
      />

      {/* Subtle bottom scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#142029]/25 to-transparent" />

      {/* Category Badge Bottom-Left */}
      {showCategoryBadge && (
        <span className="pointer-events-none absolute left-3 bottom-3 z-10 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-emerald-700 border border-emerald-200/80 text-[10px] font-extrabold uppercase tracking-wider shadow-md">
          {project.category}
        </span>
      )}

      {/* Idle Prompt Pill Bottom-Right */}
      <span
        className={`pointer-events-none absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#142029]/85 backdrop-blur-md text-white text-[11px] font-semibold shadow-md transition-opacity duration-200 ${
          cursor.active ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <MousePointer2 className="w-3 h-3 text-emerald-400" />
        {isTall ? 'Hover to scroll' : 'Click to visit'}
      </span>

      {/* Cursor-Following Circular Visit Overlay */}
      {project.liveUrl && (
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursor.x - 42}px, ${cursor.y - 42}px, 0) scale(${
              cursor.active ? 1 : 0.45
            })`,
            transition: 'opacity 0.2s ease, transform 0.08s linear',
          }}
          className={`pointer-events-none absolute top-0 left-0 z-20 w-[84px] h-[84px] rounded-full bg-gradient-to-br from-[#8CC63F] to-[#599318] text-white font-display font-extrabold text-sm shadow-[0_14px_34px_rgba(89,147,24,0.45)] ring-4 ring-white/30 flex items-center justify-center ${
            cursor.active ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Visit
        </span>
      )}
    </PreviewWrapper>
  );
}

export function PortfolioBrowserCard({
  project,
  footerLinkTo,
  onDetailsClick,
  showIndexChip = false,
  indexNumber,
  showExtendedBody = false,
  fallbackMockup = null,
}) {
  return (
    <div className="group h-full w-full min-w-0 rounded-3xl bg-white border border-emerald-100/90 p-3.5 shadow-[0_10px_32px_-12px_rgba(20,32,41,0.08)] hover:border-emerald-300 hover:shadow-[0_18px_40px_-14px_rgba(89,147,24,0.18)] flex flex-col justify-between transition-colors duration-300">
      <div className="min-w-0 w-full">
        {/* Inset Rounded Browser Window */}
        <div className="w-full min-w-0 rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F8FAF9]">
          <div className="px-3.5 py-2.5 bg-[#F8FAFC] border-b border-slate-200/70 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
              </div>
              {showIndexChip && (
                <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 text-[10px] font-mono font-extrabold">
                  #{indexNumber}
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0 px-3 py-1 rounded-md bg-white border border-slate-200/75 text-[11px] font-medium text-[#557365] truncate">
              {project.client}
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 hover:text-emerald-500 transition-colors shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          {project.image ? (
            <SiteScrollViewport project={project} />
          ) : (
            <div className="p-4">{fallbackMockup}</div>
          )}
        </div>

        {showExtendedBody && (
          <div className="px-2 pt-3.5 pb-1">
            <p className="text-xs text-[#426053] leading-relaxed line-clamp-2">{project.summary}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-md bg-[#F6FBF8] border border-emerald-100 text-[10px] font-mono font-semibold text-[#294639]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Row matching screenshot */}
      <div className="pt-4 pb-1.5 px-2 flex items-center justify-between gap-3 min-w-0">
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-[17px] font-extrabold text-[#142029] group-hover:text-emerald-700 transition-colors truncate">
            {project.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#557365] truncate">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{project.headlineMetric}</span>
          </p>
        </div>

        {footerLinkTo ? (
          <Link
            to={footerLinkTo}
            aria-label={`Inspect ${project.title}`}
            className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#8CC63F] group-hover:to-[#599318] group-hover:border-transparent group-hover:text-white group-hover:rotate-45 transition-all duration-300 shadow-xs"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={onDetailsClick}
            aria-label={`Inspect ${project.title} case study`}
            className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center shrink-0 hover:bg-gradient-to-br hover:from-[#8CC63F] hover:to-[#599318] hover:border-transparent hover:text-white hover:rotate-45 transition-all duration-300 shadow-xs cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

const ALL_MARQUEE_TECHS = Array.from(
  new Map([
    ...CORE_TECH_GRID.map((t) => [t.name, t.name]),
    ...TECH_STACKS.flatMap((group) => group.items.map((t) => [t.name, t.name])),
  ]).keys()
);

export function TechMarqueeStrip({
  dark = false,
  techs,
  subtitle = 'tools & frameworks we master',
}) {
  const sourceTechs = Array.isArray(techs) && techs.length > 0 ? techs : ALL_MARQUEE_TECHS;
  const splitAt = Math.ceil(sourceTechs.length / 2);
  const rowOne = sourceTechs.slice(0, splitAt);
  const rowTwo = sourceTechs.length > 1 ? sourceTechs.slice(splitAt) : sourceTechs;

  const repeatToFill = (items) => {
    const repeats = items.length <= 2 ? 4 : items.length <= 5 ? 3 : 2;
    return Array.from({ length: repeats }, () => items).flat();
  };

  const rows = [repeatToFill(rowOne), repeatToFill(rowTwo)];

  return (
    <section
      className={`py-12 lg:py-16 relative overflow-hidden ${
        dark
          ? 'bg-mesh-emerald text-white'
          : 'bg-white border-t border-emerald-900/6 text-[#142029]'
      }`}
    >
      {dark && (
        <>
          <div className="absolute inset-0 bg-grid-emerald-dark opacity-45 pointer-events-none" />
          <AuroraBackdrop dark />
        </>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <Reveal dir="left" className="lg:col-span-4">
            <div
              className={`inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] ${
                dark ? 'text-emerald-300' : 'text-emerald-700'
              }`}
            >
              <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-[#8CC63F] to-[#599318]" />
              Tech Stack
            </div>
            <h2
              className={`mt-3 text-2xl sm:text-3xl font-extrabold font-display leading-[1.15] ${
                dark ? 'text-white' : 'text-[#142029]'
              }`}
            >
              Built with{' '}
              <span className={dark ? 'text-emerald-400' : 'text-gradient-emerald'}>
                modern technologies
              </span>
            </h2>
            <p
              className={`mt-4 flex items-center gap-2 text-sm font-medium ${
                dark ? 'text-emerald-100/75' : 'text-[#426053]'
              }`}
            >
              <span
                className={`px-2 py-0.5 rounded-md font-extrabold text-xs ${
                  dark
                    ? 'bg-emerald-500/20 border border-emerald-400/25 text-emerald-300'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {sourceTechs.length}+
              </span>
              {subtitle}
            </p>
          </Reveal>

          <div className="lg:col-span-8 relative overflow-hidden py-2 [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="space-y-4">
              {rows.map((rowItems, rowIdx) => (
                <div
                  key={rowIdx}
                  className={`${
                    rowIdx === 0 ? 'animate-marquee' : 'animate-marquee-reverse'
                  } items-center py-0.5`}
                >
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex items-center gap-3.5 pr-3.5">
                      {rowItems.map((tech, itemIdx) => (
                        <div
                          key={`r${rowIdx}-${dup}-${itemIdx}-${tech}`}
                          className={`inline-flex items-center gap-2.5 rounded-full transition-all whitespace-nowrap ${
                            dark
                              ? 'pl-2 pr-4 py-2 bg-white/6 border border-emerald-400/20 backdrop-blur-md hover:border-emerald-400/50 text-white'
                              : 'px-4 py-2.5 bg-white border border-emerald-200/75 shadow-[0_4px_14px_rgba(20,32,41,0.05)] hover:border-emerald-400 hover:shadow-md text-[#142029]'
                          }`}
                        >
                          {dark ? (
                            <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs">
                              <TechIcon name={tech} className="w-4 h-4" />
                            </span>
                          ) : (
                            <TechIcon name={tech} className="w-5 h-5 shrink-0" />
                          )}
                          <span className="text-xs sm:text-sm font-bold">{tech}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

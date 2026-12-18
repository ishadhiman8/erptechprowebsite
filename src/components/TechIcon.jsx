import {
  BarChart3,
  CloudCog,
  Code2,
  Fingerprint,
  GraduationCap,
  LineChart,
  MessageSquare,
  Monitor,
  SearchCheck,
  Store,
} from 'lucide-react';

export default function TechIcon({ name, className = 'w-10 h-10', dark = false }) {
  const strokeMain = dark ? '#8CC63F' : '#447313';
  const fillAccent = dark ? '#AFE07D' : '#599318';

  switch (name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#E34F26" />
          <path d="M12 4.5v14.8l5-1.9L18.2 4.5H12z" fill="#EF652A" />
          <path
            d="M7.5 7.5h9l-.3 2.3H9.9l.2 2.2h5.8l-.6 4.4-3.3 1.1-3.3-1.1-.2-2h2.2l.1 1 1.2.4 1.2-.4.2-1.8H8.1L7.5 7.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#1572B6" />
          <path d="M12 4.5v14.8l5-1.9L18.2 4.5H12z" fill="#33A9DC" />
          <path
            d="M7.6 7.5h8.8l-.3 2.2H9.8l.2 2.1h5.8l-.6 4.6-3.2 1.1-3.2-1.1-.2-2h2.1l.1 1 1.2.4 1.2-.4.2-1.8H8l-.4-6.1z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <path
            d="M11 11.2v4.6c0 1.4-.8 2-1.9 2-.8 0-1.4-.4-1.7-1M14 16.7c.5.6 1.3.9 2.2.9 1.2 0 2-.6 2-1.6 0-.9-.5-1.3-1.7-1.7l-.6-.2c-1-.3-1.5-.7-1.5-1.6 0-.9.8-1.5 1.8-1.5.9 0 1.5.3 2 .9"
            stroke="#142029"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'React':
    case 'React.js':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#06B6D4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#06B6D4" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(60 12 12)"
            stroke="#06B6D4"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(120 12 12)"
            stroke="#06B6D4"
            strokeWidth="1.5"
          />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 5.5c-2.9 0-4.7 1.4-5.4 4.3 1.1-1.4 2.4-2 3.8-1.6.8.2 1.4.8 2.1 1.5C13.6 10.8 14.8 12 17.5 12c2.9 0 4.7-1.4 5.4-4.3-1.1 1.4-2.4 2-3.8 1.6-.8-.2-1.4-.8-2.1-1.5C15.9 6.7 14.7 5.5 12 5.5zm-5.5 6.5c-2.9 0-4.7 1.4-5.4 4.3 1.1-1.4 2.4-2 3.8-1.6.8.2 1.4.8 2.1 1.5C8.1 17.3 9.3 18.5 12 18.5c2.9 0 4.7-1.4 5.4-4.3-1.1 1.4-2.4 2-3.8 1.6-.8-.2-1.4-.8-2.1-1.5-1.1-1.1-2.3-2.3-5-2.3z"
            fill="#0EA5E9"
          />
        </svg>
      );

    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M5.5 4.5A2.5 2.5 0 0 1 8 2h8a2.5 2.5 0 0 1 2.5 2.5v2c0 1.4 1.1 2.5 2 3-.9.5-2 1.6-2 3v5A2.5 2.5 0 0 1 16 20H8a2.5 2.5 0 0 1-2.5-2.5v-5c0-1.4-1.1-2.5-2-3 .9-.5 2-1.6 2-3v-2z"
            fill="#7952B3"
          />
          <path
            d="M9.5 7.5h3.2c1.4 0 2.3.7 2.3 1.9 0 .9-.5 1.5-1.3 1.7 1 .2 1.7.9 1.7 2 0 1.4-1 2.2-2.6 2.2H9.5V7.5zm1.9 3.1h1.2c.6 0 1-.4 1-.9s-.4-.9-1-.9h-1.2v1.8zm0 3.4h1.4c.7 0 1.1-.4 1.1-1s-.4-1-1.1-1h-1.4v2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M10 17.2c-2.5.4-4 .9-4 1.5 0 .8 2.7 1.3 6 1.3s6-.5 6-1.3c0-.5-1.1-.9-2.8-1.2"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M7.5 11.5h7.2v3.1a3.6 3.6 0 0 1-7.2 0v-3.1z"
            stroke="#EA580C"
            strokeWidth="1.6"
            fill="#EA580C"
            fillOpacity="0.18"
          />
          <path
            d="M14.7 12h1.2a1.6 1.6 0 0 1 0 3.2h-1.2"
            stroke="#EA580C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9.6 9c-.7-1 .9-2 .2-3.2M12.2 9c-.7-1 .9-2 .2-3.2"
            stroke="#EF4444"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M18.5 13.5c-1.1-3.3-3.8-6-7.6-6.5-1.7-.2-3 .5-4 1.6-.6-.4-1.6-.5-2.4 0 .9.5 1.4 1.1 1.6 1.8-.3 1-.2 2.2.3 3.2.8 1.5 2.4 2.6 4.4 2.8 2.2.2 4.1-.7 5.3-2.1.8.4 1.8.6 2.7.5-.3-.5-.3-.9-.3-1.3z"
            fill="#0284C7"
            fillOpacity="0.2"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="14.2" cy="10.4" r="0.9" fill="#38BDF8" />
          <path d="M5 18.8h14" stroke="#F59E0B" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.2 20.8 7.1v9.8L12 21.8 3.2 16.9V7.1L12 2.2z"
            fill="#5FA04E"
            fillOpacity="0.18"
            stroke="#5FA04E"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 15V9l5.6 6V9"
            stroke="#5FA04E"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'PHP & Laravel':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 7.5 8 5l4 2.5v5L8 15l-4-2.5v-5zM12 12.5 16 10l4 2.5v5L16 20l-4-2.5v-5z"
            stroke="#FF2D20"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M8 15v4l4-1.5" stroke="#FF2D20" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="12"
            y="2.2"
            width="13.8"
            height="13.8"
            rx="2.6"
            transform="rotate(45 12 2.2)"
            fill={dark ? '#FFFFFF' : '#F05032'}
          />
          <circle cx="11.5" cy="9.2" r="1.35" fill={dark ? '#142029' : '#FFFFFF'} />
          <circle cx="11.5" cy="15.2" r="1.35" fill={dark ? '#142029' : '#FFFFFF'} />
          <circle cx="15" cy="12" r="1.35" fill={dark ? '#142029' : '#FFFFFF'} />
          <path
            d="M9.6 7.4 11.5 9.2v6M11.5 9.2l3.5 2.8"
            stroke={dark ? '#142029' : '#FFFFFF'}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill={dark ? '#FFFFFF' : '#142029'} />
          <path
            d="M12 4.5A7.5 7.5 0 0 0 9.6 19.1c.4.1.5-.2.5-.4v-1.4c-2.1.5-2.5-1-2.5-1-.3-.9-.8-1.1-.8-1.1-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.8.8 2.2.6.1-.5.3-.8.5-1-1.7-.2-3.4-.8-3.4-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2 0 0 .6-.2 2.1.8a7.2 7.2 0 0 1 3.8 0c1.4-1 2.1-.8 2.1-.8.4 1 .2 1.8.1 2 .5.5.8 1.2.8 2 0 2.9-1.7 3.5-3.4 3.7.3.2.5.7.5 1.4v2c0 .2.1.5.5.4A7.5 7.5 0 0 0 12 4.5z"
            fill={dark ? '#142029' : '#FFFFFF'}
          />
        </svg>
      );

    case 'Cloud VPS & AWS':
      return <CloudCog className={className} style={{ color: '#F59E0B' }} />;

    case 'Figma':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" fill="#F24E1E" />
          <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" fill="#FF7262" />
          <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M9 15h3v3a3 3 0 1 1-3-3z" fill="#0ACF83" />
        </svg>
      );

    case '4K Smart Boards':
      return <Monitor className={className} style={{ color: strokeMain }} />;

    case 'React Native':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect
            x="6.5"
            y="2.5"
            width="11"
            height="19"
            rx="2.5"
            stroke="#06B6D4"
            strokeWidth="1.7"
          />
          <circle cx="12" cy="11.5" r="1.4" fill="#06B6D4" />
          <ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" stroke="#06B6D4" strokeWidth="1.2" />
          <ellipse
            cx="12"
            cy="11.5"
            rx="4.2"
            ry="1.8"
            transform="rotate(60 12 11.5)"
            stroke="#06B6D4"
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'Flutter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M13.5 3 5 11.5l2.7 2.7L18.9 3h-5.4z" fill="#47C5FB" />
          <path d="M13.5 11.2 9.1 15.6l2.7 2.7 7.1-7.1h-5.4z" fill="#47C5FB" />
          <path d="M11.8 18.3 14.5 21h4.4l-4.4-4.4-2.7 1.7z" fill="#00569E" />
        </svg>
      );

    case 'Android Studio':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5.5 14a6.5 6.5 0 0 1 13 0v1.5h-13V14z" fill="#3DDC84" />
          <path
            d="M8 6.5 9.5 9M16 6.5 14.5 9"
            stroke="#3DDC84"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="9.5" cy="11.8" r="0.9" fill="#142029" />
          <circle cx="14.5" cy="11.8" r="0.9" fill="#142029" />
          <rect x="6.5" y="16.5" width="11" height="3.5" rx="1.2" fill="#3DDC84" fillOpacity="0.45" />
        </svg>
      );

    case 'Firebase':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5.5 17.5 8 4.5l3.5 6.3L5.5 17.5z" fill="#FFA000" />
          <path d="M5.5 17.5 14.5 8l4 9.5-6.5 3.5-6.5-3.5z" fill="#FFCA28" />
          <path d="M5.5 17.5 18.5 17.5 12 21l-6.5-3.5z" fill="#F57C00" />
        </svg>
      );

    case 'Student / Parent App':
      return <GraduationCap className={className} style={{ color: strokeMain }} />;

    case 'Technical SEO':
      return <SearchCheck className={className} style={{ color: strokeMain }} />;

    case 'Google Search Console':
      return <LineChart className={className} style={{ color: '#2563EB' }} />;

    case 'GA4 Analytics':
      return <BarChart3 className={className} style={{ color: '#F97316' }} />;

    case 'Schema Markup':
      return <Code2 className={className} style={{ color: fillAccent }} />;

    case 'Google Business':
      return <Store className={className} style={{ color: '#2563EB' }} />;

    case 'WhatsApp API':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.4-1.2A9 9 0 1 0 12 3z"
            fill="#25D366"
            fillOpacity="0.2"
            stroke="#25D366"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 8.8c-.2-.4-.4-.4-.7-.4h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.9 4.2 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.1-1.4-.1-.1-.3-.2-.7-.4l-1.7-.8c-.2-.1-.4-.1-.6.2-.2.3-.7.8-.8 1-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.5-1.2z"
            fill="#25D366"
          />
        </svg>
      );

    case 'DLT Bulk SMS':
      return <MessageSquare className={className} style={{ color: fillAccent }} />;

    case 'Tally & Biometric':
      return <Fingerprint className={className} style={{ color: strokeMain }} />;

    case 'WordPress':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#21759B" />
          <path
            d="M7.2 8.5h2.2l2.1 6.2 1.7-4.7-.7-1.5h2.2l2 6.2 1.4-4.5c.2-.6 0-1.1-.4-1.7M5.5 12c0 2.7 1.6 5 4 6l-2.8-7.7A6.5 6.5 0 0 0 5.5 12z"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return <CloudCog className={className} style={{ color: strokeMain }} />;
  }
}

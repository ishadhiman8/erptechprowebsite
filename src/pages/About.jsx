import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  Globe2,
  HeartHandshake,
  Mail,
  ShieldCheck,
  Sparkles,
  Users,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/SEO';
import {
  AnimatedCounter,
  AuroraBackdrop,
  LogoEmblem,
  MagneticButton,
  Reveal,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
  TechMarqueeStrip,
  TiltCard,
} from '../components/MotionPrimitives';
import { COMPANY, STATS, TEAM_MEMBERS } from '../data/siteData';

const VALUES = [
  {
    number: '01',
    icon: Compass,
    title: 'Bespoke Digital Engineering',
    desc: 'We craft tailored Website Design and Software Development systems aligned cleanly with your exact institutional or business workflows.',
    points: ['Custom React & scalable APIs', 'Zero rigid bloated templates'],
  },
  {
    number: '02',
    icon: HeartHandshake,
    title: 'Client-First Support',
    desc: 'Complete staff training after launch, fast responses on WhatsApp & phone, and dependable long-term technical assistance.',
    points: ['Roorkee & Saharanpur teams', 'Hands-on onboarding & updates'],
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Speed, SEO & Security',
    desc: 'Mobile-first websites, technical Website SEO, and secure software applications engineered for daily speed and Google visibility.',
    points: ['Google Page-1 technical SEO', 'Core Web Vitals & SSL security'],
  },
  {
    number: '04',
    icon: Users,
    title: 'Dedicated In-House Team',
    desc: 'Focused specialists across Website Design, Software Development, Website SEO, and Application Development under one roof.',
    points: ['10+ full-time specialists', 'Clear sprint & launch milestones'],
  },
];

function SocialBrandIcon({ platform }) {
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden="true">
      <path d="M21.5 8.2a2.7 2.7 0 0 0-1.9-1.9C17.9 5.8 12 5.8 12 5.8s-5.9 0-7.6.5a2.7 2.7 0 0 0-1.9 1.9C2 9.9 2 12 2 12s0 2.1.5 3.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.7 2.7 0 0 0 1.9-1.9c.5-1.7.5-3.8.5-3.8s0-2.1-.5-3.8zM10 15V9l5.2 3-5.2 3z" />
    </svg>
  );
}

export default function About({ onOpenQuote }) {
  return (
    <>
      <SEO
        title="About Us"
        description="Meet ERP Tech Pro at Near Golden Future Library, Roorkee, Haridwar, Uttarakhand - 247667 — delivering Website Design, Software Development, Website SEO, and Application Development."
        keywords={['About ERP Tech Pro Roorkee', 'IT Company in Roorkee Haridwar Uttarakhand']}
        image="/images/about-team-collab.jpg"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      {/* Hero Banner */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-14 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <AuroraBackdrop />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 items-center gap-10 lg:gap-12">
            <Reveal dir="left" className="lg:col-span-6 min-w-0 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 bg-emerald-50 text-emerald-700 border border-emerald-200 self-start">
                <Sparkles className="w-3.5 h-3.5" />
                About ERP Tech Pro • {COMPANY.tagline}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#142029] leading-[1.12]">
                Engineering Studio Built for{' '}
                <span className="text-gradient-emerald">Lasting Impact.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base text-[#426053] leading-relaxed">
                <strong className="text-[#142029]">ERP Tech Pro</strong>{' '}
                is a
                dedicated technology agency headquartered in Roorkee with a corporate office in
                Saharanpur. Our in-house developers, designers, and SEO specialists help businesses,
                schools, and institutes grow with modern, reliable digital systems.
              </p>

              <div className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 max-w-2xl text-xs sm:text-sm font-semibold text-[#1b3a2d]">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Website Design &amp; Website SEO
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Software &amp; Application Development
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Roorkee &amp; Saharanpur Offices
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Staff Training &amp; Dedicated Support
                </span>
              </div>
            </Reveal>

            <Reveal dir="right" delay={0.1} className="lg:col-span-6 relative">
              <div className="relative pl-4 sm:pl-10 pb-10 sm:pb-12 pt-2">
                {/* Main Top-Right Studio Teamwork Photo */}
                <div className="group rounded-3xl overflow-hidden border-2 border-emerald-200/80 bg-white shadow-[0_24px_60px_-15px_rgba(20,32,41,0.20)]">
                  <img
                    src="/images/about-team-work.jpg"
                    alt="ERP Tech Pro engineers collaborating on software and web systems"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Overlapping Bottom-Left Team Celebration Photo */}
                <div className="group animate-bob relative sm:absolute left-0 bottom-0 -mt-12 sm:mt-0 w-[62%] sm:w-[52%] rounded-2xl overflow-hidden border-4 border-white bg-white shadow-[0_20px_50px_-12px_rgba(20,32,41,0.26)] z-10">
                  <img
                    src="/images/about-team-collab.jpg"
                    alt="ERP Tech Pro client launch celebration"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Orbiting Brand Seal Floating Between Overlapping Photos */}
                <div className="absolute left-[36%] sm:left-[28%] top-[54%] sm:top-[50%] -translate-y-1/2 z-20 rounded-full p-1.5 bg-white/95 border border-emerald-200 shadow-2xl">
                  <LogoEmblem size="lg" float alt="ERP Tech Pro Brand Emblem" />
                </div>
              </div>
            </Reveal>
          </div>

          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <TiltCard className="group card-shine h-full rounded-3xl glass-card p-6 text-center hover:border-emerald-300">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#142029] font-display">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm sm:whitespace-nowrap font-bold text-[#142029]">
                    {stat.label}
                  </p>
                  <p className="text-xs sm:whitespace-nowrap text-[#557365] mt-0.5">
                    {stat.sublabel}
                  </p>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-10 bg-white overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          <Reveal dir="left" className="min-w-0 card-shine rounded-3xl bg-[#F6FBF8] border border-emerald-100 p-8 sm:p-10 hover:border-emerald-300 transition-colors">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Our Mission
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#142029]">
              Eliminate technical friction for ambitious organizations.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#426053] leading-relaxed">
              Too many high-potential businesses are slowed down by brittle websites, fragmented
              legacy software, and opaque agencies. Our mission is to deliver clean, fast,
              measurable digital infrastructure with complete transparency and ownership.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#1b3a2d]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                100% client IP &amp; repository ownership from commit one
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                Dedicated cross-functional pods aligned to your timezone
              </li>
            </ul>
          </Reveal>

          <Reveal
            dir="right"
            delay={0.1}
            className="min-w-0 card-shine rounded-3xl bg-mesh-emerald text-white p-8 sm:p-10 relative overflow-hidden"
          >
            <AuroraBackdrop dark />
            <div className="relative">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                4 Core Service Pillars
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold">
                Focused on Website Design, Software, SEO &amp; App Excellence.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-emerald-100/80 leading-relaxed">
                Our engineering practices adhere to modern speed, SEO, and security benchmarks so
                businesses and institutions can scale forward with confidence.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  'Website Design',
                  'Software Development',
                  'Website SEO',
                  'Application Development',
                ].map((badge) => (
                  <div
                    key={badge}
                    className="rounded-xl glass-dark px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-emerald-100"
                  >
                    <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tech Stack Marquee (Before Core Values) */}
      <TechMarqueeStrip />

      {/* Core Values */}
      <section className="py-12 lg:py-14 bg-[#F6FBF8] border-y border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our DNA"
            title="Principles That Guide Every"
            highlight="Line of Code"
            description="Great software is equal parts technical rigor, empathetic UX, and dependable partnership."
          />

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <StaggerItem key={val.title}>
                <TiltCard className="group card-shine relative overflow-hidden h-full rounded-3xl bg-white border border-emerald-100 p-6 shadow-sm hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-900/8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#8CC63F] group-hover:to-[#599318] group-hover:border-transparent group-hover:text-white group-hover:-rotate-6 group-hover:scale-110 transition-all duration-300 shadow-xs">
                        <val.icon className="w-6 h-6" />
                      </div>
                      <span
                        aria-hidden="true"
                        className="sg-num-stroke font-display font-extrabold text-4xl leading-none select-none"
                      >
                        {val.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#142029] group-hover:text-emerald-700 transition-colors">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#426053] leading-relaxed">{val.desc}</p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-emerald-100 space-y-1.5">
                    {val.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-xs font-semibold text-[#294639]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Team"
            title="Meet Our Expert"
            highlight="Team"
            description="Our specialists in Website Design, Software Development, Website SEO, and Application Development."
          />

          <StaggerGrid className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 xl:gap-5">
            {TEAM_MEMBERS.map((leader) => (
              <StaggerItem key={leader.name} className="min-w-0">
                <TiltCard className="group card-shine h-full min-w-0 rounded-2xl sm:rounded-3xl bg-white border border-emerald-100/90 overflow-hidden shadow-[0_10px_30px_-14px_rgba(20,32,41,0.10)] hover:border-emerald-300 hover:shadow-[0_20px_45px_-12px_rgba(89,147,24,0.18)] transition-all duration-400 flex flex-col items-center text-center pb-4 sm:pb-5">
                  {/* Green Gradient Top Banner with Translucent Circles */}
                  <div className="relative w-full h-14 sm:h-20 bg-gradient-to-br from-[#8CC63F] via-[#72B325] to-[#447313] overflow-hidden shrink-0">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 -left-6 w-20 h-20 rounded-full bg-white/15"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-8 -right-4 w-24 h-24 rounded-full bg-white/10"
                    />
                  </div>

                  {/* Overlapping Circular Photo with Dashed Emerald Orbit Ring */}
                  <div className="-mt-9 sm:-mt-12 relative z-10 w-18 h-18 sm:w-24 sm:h-24 rounded-full p-1 bg-white shadow-lg">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-dashed border-emerald-400/75 group-hover:rotate-45 transition-transform duration-700"
                    />
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#F3FAEB]">
                      {leader.image ? (
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className={
                            leader.imageClass ||
                            'w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105'
                          }
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-600 to-emerald-900 text-white font-display font-extrabold text-xl">
                          {leader.initials}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-2.5 sm:px-3.5 pt-2.5 sm:pt-3.5 flex-1 flex flex-col items-center justify-between w-full min-w-0">
                    <div className="w-full min-w-0">
                      <h3 className="text-xs sm:text-[15px] xl:text-base font-extrabold font-display text-[#142029] group-hover:text-emerald-700 transition-colors leading-snug">
                        {leader.name}
                      </h3>
                      <span className="mt-1.5 inline-flex items-center justify-center px-2 sm:px-2.5 py-0.5 rounded-full bg-[#F3FAEB] text-[#447313] border border-emerald-200/80 text-[10px] sm:text-[11px] font-bold max-w-full">
                        {leader.role}
                      </span>
                    </div>

                    <a
                      href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Inquiry for ${leader.name}`)}`}
                      aria-label={`Email ${leader.name}`}
                      className="mt-3 sm:mt-4 inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#F8FCF9] border border-emerald-200/80 text-[#447313] hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-all duration-300 shadow-xs"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Social Media & Video Showcase (Before Offices) */}
      <section className="py-12 lg:py-16 bg-white border-t border-emerald-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Social & Video Hub"
            title="Connect With Us On"
            highlight="Instagram, Facebook & YouTube"
            description="Watch live software walkthroughs, project launches, and digital growth insights from ERP Tech Pro."
          />

          {/* 3 Official Social Channels: Instagram, Facebook & YouTube */}
          <StaggerGrid className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                key: 'instagram',
                name: 'Instagram',
                handle: '@erptechproofficial',
                cta: 'Visit Instagram',
                href: COMPANY.socials.instagram,
              },
              {
                key: 'facebook',
                name: 'Facebook',
                handle: 'ERP Tech Pro Official',
                cta: 'Visit Facebook',
                href: COMPANY.socials.facebook,
              },
              {
                key: 'youtube',
                name: 'YouTube',
                handle: '@erptechpro',
                cta: 'Visit YouTube',
                href: COMPANY.socials.youtube,
              },
            ].map((social) => (
              <StaggerItem key={social.key}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center text-center h-full rounded-3xl bg-[#F8FCF9] border border-emerald-100 p-7 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#8CC63F] to-[#599318] text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                    <SocialBrandIcon platform={social.key} />
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-[#142029]">{social.name}</h3>
                  <p className="mt-1 text-xs font-mono font-semibold text-emerald-700">
                    {social.handle}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-emerald-200 text-xs font-bold text-emerald-700">
                    {social.cta}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerGrid>


        </div>
      </section>

      {/* Offices */}
      <section className="py-10 bg-[#F6FBF8] overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Offices"
            title="Roorkee &amp; Saharanpur"
            highlight="Offices"
            description="Visit our Head Office in Roorkee or our Corporate Office in Saharanpur."
          />

          <div className="grid sm:grid-cols-2 max-w-4xl mx-auto gap-6">
            {COMPANY.offices.map((office, idx) => (
              <Reveal key={office.city} dir={idx === 0 ? 'left' : 'right'} delay={idx * 0.08} className="min-w-0">
                <TiltCard className="group card-shine h-full rounded-3xl bg-white border border-emerald-100 p-6 shadow-sm hover:border-emerald-300 hover:shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <Globe2 className="w-5 h-5 text-emerald-600 group-hover:rotate-12 transition-transform" />
                    <span className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      {office.timezone}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#142029]">{office.city}</h3>
                  <p className="text-xs font-semibold text-emerald-700">{office.role}</p>
                  <p className="mt-3 text-xs text-[#426053] leading-relaxed">{office.address}</p>
                  <p className="mt-3 text-xs font-mono font-semibold text-[#142029]">
                    {office.phone}
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <button
                onClick={() => onOpenQuote()}
                className="btn-shine inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
              >
                Partner With ERP Tech Pro
                <ArrowRight className="w-4 h-4" />
              </button>
            </MagneticButton>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl border border-emerald-200 bg-white hover:bg-emerald-50 text-[#142029] font-bold text-sm transition-all"
            >
              View Case Studies
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

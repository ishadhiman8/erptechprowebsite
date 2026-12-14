import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Compass,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/SEO';
import {
  AnimatedCounter,
  Reveal,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { COMPANY, STATS, TEAM_MEMBERS } from '../data/siteData';

const VALUES = [
  {
    icon: Compass,
    title: 'Bespoke Digital Engineering',
    desc: 'We craft tailored Website Design and Software Development systems aligned with your exact workflows.',
  },
  {
    icon: HeartHandshake,
    title: 'Client-First Support',
    desc: 'Complete staff training after launch, fast response on WhatsApp & phone, and dependable ongoing support.',
  },
  {
    icon: ShieldCheck,
    title: 'Speed, SEO & Security',
    desc: 'Mobile-first websites, technical Website SEO, and secure software applications built for daily reliability.',
  },
  {
    icon: Users,
    title: 'Dedicated In-House Team',
    desc: 'Specialists in Website Design, Software Development, Website SEO, and Application Development under one roof.',
  },
];

export default function About({ onOpenQuote }) {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about ERP Tech Pro (www.gurudesi.com)—specializing in Website Design, Software Development, Website SEO, and Application Development across Roorkee and Saharanpur."
      />

      {/* Hero Banner */}
      <section className="pt-24 pb-10 lg:pt-28 lg:pb-12 bg-mesh-light relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-emerald pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4 bg-emerald-50 text-emerald-700 border border-emerald-200 self-start">
                <Sparkles className="w-3.5 h-3.5" />
                About ERP Tech Pro • {COMPANY.tagline}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-[1.85rem] xl:text-[2.35rem] xl:whitespace-nowrap font-extrabold text-[#142029] leading-[1.12]">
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


            </div>

            <div className="shrink-0 flex justify-center">
              <div className="px-7 pt-7 pb-6 rounded-3xl glass-card flex flex-col items-center justify-center text-center">
                <img
                  src="/logo.png"
                  alt="ERP Tech Pro Brand Emblem"
                  className="w-36 h-36 sm:w-40 sm:h-40 lg:w-45 lg:h-45 aspect-square rounded-full object-cover ring-4 ring-emerald-400/50 shadow-xl bg-[#243442]"
                />
                <span className="mt-4 text-base font-extrabold text-[#142029]">ERP Tech Pro</span>
              </div>
            </div>
          </div>

          <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="rounded-3xl glass-card p-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-gradient-emerald font-display">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm sm:whitespace-nowrap font-bold text-[#142029]">
                    {stat.label}
                  </p>
                  <p className="text-xs sm:whitespace-nowrap text-[#557365] mt-0.5">
                    {stat.sublabel}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          <Reveal className="rounded-3xl bg-[#F6FBF8] border border-emerald-100 p-8 sm:p-10">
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
            delay={0.1}
            className="rounded-3xl bg-mesh-emerald text-white p-8 sm:p-10 relative overflow-hidden"
          >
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

      {/* Core Values */}
      <section className="py-10 bg-[#F6FBF8] border-y border-emerald-900/6">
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
                <div className="h-full rounded-3xl bg-white border border-emerald-100 p-6 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
                    <val.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#142029]">{val.title}</h3>
                  <p className="mt-2 text-sm text-[#426053] leading-relaxed">{val.desc}</p>
                </div>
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

          <StaggerGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((leader) => (
              <StaggerItem key={leader.name}>
                <div className="h-full rounded-3xl bg-[#F9FCFA] border border-emerald-100 p-6 hover:border-emerald-300 transition-colors">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-900 text-white font-display font-extrabold text-lg flex items-center justify-center mb-4">
                    {leader.initials}
                  </div>
                  <h3 className="text-lg font-bold text-[#142029]">{leader.name}</h3>
                  <p className="text-xs font-bold text-emerald-700 mt-0.5">{leader.role}</p>
                  <p className="mt-3 text-sm text-[#426053] leading-relaxed">{leader.bio}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Offices */}
      <section className="py-10 bg-[#F6FBF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Offices"
            title="Roorkee &amp; Saharanpur"
            highlight="Offices"
            description="Visit our Head Office in Roorkee or our Corporate Office in Saharanpur."
          />

          <div className="grid sm:grid-cols-2 max-w-4xl mx-auto gap-6">
            {COMPANY.offices.map((office) => (
              <Reveal key={office.city}>
                <div className="h-full rounded-3xl bg-white border border-emerald-100 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <Globe2 className="w-5 h-5 text-emerald-600" />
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
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <button
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              Partner With ERP Tech Pro
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/projects"
              className="ml-4 inline-flex items-center gap-2 px-6 py-4 rounded-2xl border border-emerald-200 bg-white hover:bg-emerald-50 text-[#142029] font-bold text-sm transition-all"
            >
              View Case Studies
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

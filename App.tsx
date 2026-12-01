import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  MapPin,
  Phone,
  ArrowUpRight,
  CheckCircle2,
  Youtube,
  Facebook,
  Linkedin,
  Twitter,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ScrollSequenceBackground } from './components/ScrollSequenceBackground';
import { HeroRightGallery } from './components/HeroRightGallery';

const DEPARTMENTS = [
  {
    index: '01',
    title: 'Digital Systems & Software Development',
    description:
      'Developing and evaluating regional digital platforms, such as Early Warning Information (EWI) databases, industry/investment management systems, integrated audit software, and asset registration systems.',
    span: 'md:col-span-1 lg:col-span-7',
  },
  {
    index: '02',
    title: 'Technology Training & Capacity Building',
    description:
      'Running digital skills and technical capacity-building trainings for professionals and institutions across zones and towns.',
    span: 'md:col-span-1 lg:col-span-5',
  },
  {
    index: '03',
    title: 'Innovation & Applied Technology',
    description:
      'Supporting innovation initiatives, emerging technologies (such as AI studies and renewable/solar solutions), and cybersecurity awareness.',
    span: 'md:col-span-1 lg:col-span-5',
  },
  {
    index: '04',
    title: 'Digital Hub / Infrastructure Initiatives',
    description:
      'Partnering on regional digital infrastructure and technology hub development, including plans for a Digital Technology Business Center in Bahir Dar with data center, AI, software, and smart technology components.',
    span: 'md:col-span-1 lg:col-span-7',
  },
] as const;

const SERVICES = [
  {
    index: '01',
    title: 'Technology Training & Capacity Building',
    detail: 'For regional staff, professionals, and communities',
  },
  {
    index: '02',
    title: 'ICT & Digital System Support',
    detail: 'For regional government operations and public service delivery',
  },
  {
    index: '03',
    title: 'Innovation & Digital Transformation Programs',
    detail: 'Across regional zones and towns',
  },
] as const;

const PHONES = [
  { display: '+251 91 807 9447', href: 'tel:+251918079447', note: 'Direct Line' },
  { display: '+251 91 885 0885', href: 'tel:+251918850885', note: 'Direct Line' },
  { display: '058-226-3759', href: 'tel:0582263759', note: 'Switchboard' },
] as const;

const SOCIALS = [
  { name: 'YouTube', href: 'https://www.youtube.com', icon: Youtube },
  { name: 'Facebook', href: 'https://www.facebook.com', icon: Facebook },
  { name: 'LinkedIn', href: 'https://www.linkedin.com', icon: Linkedin },
  { name: 'Twitter', href: 'https://x.com', icon: Twitter },
] as const;

export default function App() {
  const heroContentRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Technology Training & Capacity Building');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal-on-scroll')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.08 }
    );

    revealElements.forEach((el) => observer.observe(el));

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const handleHeroScroll = () => {
      const heroEl = heroContentRef.current;
      if (!heroEl) return;
      if (reducedMotion) {
        heroEl.style.opacity = '1';
        heroEl.style.transform = 'none';
        return;
      }
      const vh = Math.max(1, window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / (vh * 0.75)));
      heroEl.style.opacity = String(1 - ratio);
      heroEl.style.transform = `translateY(${-ratio * 64}px)`;
    };

    handleHeroScroll();
    window.addEventListener('scroll', handleHeroScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleHeroScroll);
    };
  }, [submitted]);

  const handleInquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Please complete your name, phone or email, and inquiry details.');
      return;
    }
    setError(null);
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div id="top" className="relative min-h-dvh flex flex-col bg-black text-slate-100">
      {/* Immovable Top Navigation */}
      <Navbar />

      {/* Full-Screen Scroll-Driven 18-Frame Background Animation */}
      <ScrollSequenceBackground />

      {/* Semantic HTML Content Sections Directly Over the Scroll Animation */}
      <main className="relative z-10 flex-1 overflow-x-clip drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
        {/* Hero Section */}
        <section className="min-h-dvh pt-24 sm:pt-28 lg:pt-32 flex flex-col justify-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
          <div
            ref={heroContentRef}
            className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 will-change-transform"
          >
            {/* Left: Hero Text & Primary CTA right next to the 2 images */}
            <div className="lg:col-span-6 min-w-0 flex flex-col items-start">
              <p className="reveal-on-scroll text-xs sm:text-sm font-medium text-slate-300 tracking-wide mb-2">
                Bahir Dar · Amhara Region, Ethiopia
              </p>
              <h1
                style={{ transitionDelay: '60ms' }}
                className="reveal-on-scroll font-display text-[clamp(1.85rem,3.6vw,3.25rem)] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
              >
                Innovation and Technology of Amhara Bureau
              </h1>
              <p
                style={{ transitionDelay: '120ms' }}
                className="reveal-on-scroll mt-3 text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed"
              >
                Advancing digital transformation, regional software infrastructure, and applied technology capacity across Amhara.
              </p>

              <div
                style={{ transitionDelay: '160ms' }}
                className="reveal-on-scroll mt-6 w-full sm:w-auto"
              >
                <a
                  href="#mission"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0072BC] rounded-lg hover:bg-[#005A9C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Explore Mandate</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Horizontal Scroll-to-the-Right 2-Image Gallery */}
            <div className="lg:col-span-6 min-w-0">
              <HeroRightGallery />
            </div>
          </div>
        </section>

        {/* Section 1: Mission & Vision */}
        <section
          id="mission"
          aria-labelledby="mission-heading"
          className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28"
        >
          <div className="reveal-on-scroll border-t border-[#0072BC]/45 pt-8 sm:pt-12 lg:pt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
                <div className="reveal-on-scroll flex items-center gap-3.5 sm:gap-4">
                  <div className="bg-white rounded-xl p-1.5 sm:p-2 shrink-0">
                    <img
                      src="/assets/aistudio/logo_84166b92.webp"
                      alt="AIT Amhara Bureau Shield Logo"
                      className="h-12 sm:h-14 w-auto object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-[#38A3E8]">
                      Regional Public Mandate
                    </span>
                    <h2
                      id="mission-heading"
                      className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]"
                    >
                      Mission &amp; Vision
                    </h2>
                  </div>
                </div>
                <p
                  style={{ transitionDelay: '80ms' }}
                  className="reveal-on-scroll text-sm text-slate-300 leading-relaxed max-w-md"
                >
                  Bahir Dar, Amhara Region · Public ICT, innovation programs, and institutional digital transformation.
                </p>
              </div>

              <article
                style={{ transitionDelay: '80ms' }}
                className="reveal-on-scroll lg:col-span-7 flex flex-col gap-5 border border-[#0072BC]/45 rounded-xl p-5 sm:p-8"
              >
                <div className="reveal-on-scroll flex flex-col gap-3">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    Mandate &amp; Focus
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    Publicly indexed listings for the Bureau emphasize encouraging innovation and digital transformation across Amhara through technology-driven solutions and inclusive regional development, as well as delivering technology training and public ICT/innovation services.
                  </p>
                </div>

                <div
                  style={{ transitionDelay: '120ms' }}
                  className="reveal-on-scroll pt-4 border-t border-white/10"
                >
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Exact verbatim mission and vision statements are not fully published in public search snippets; check official Bureau portals directly for formal text.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 2: Departments & Initiatives */}
        <section
          id="departments"
          aria-labelledby="departments-heading"
          className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28"
        >
          <div className="flex flex-col gap-8 sm:gap-10">
            <header className="reveal-on-scroll flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0072BC]/45 pb-6 sm:pb-8">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#38A3E8] mb-2">
                  Functional Areas &amp; Programs
                </p>
                <h2
                  id="departments-heading"
                  className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]"
                >
                  Departments &amp; Initiatives
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
                Public records and Bureau updates highlight the following functional areas and initiatives across the Amhara region.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
              {DEPARTMENTS.map((dept, idx) => (
                <article
                  key={dept.index}
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className={`reveal-on-scroll ${dept.span} border border-[#0072BC]/45 rounded-xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-6 hover:border-[#38A3E8]/50 transition-colors duration-150`}
                >
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-xs font-semibold text-[#38A3E8] tabular-nums">
                      {dept.index}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight [text-wrap:balance]">
                      {dept.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Services */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28"
        >
          <div className="reveal-on-scroll border-t border-[#0072BC]/45 pt-8 sm:pt-12 lg:pt-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
                <p className="reveal-on-scroll text-xs font-medium text-[#38A3E8]">
                  Public Service Delivery
                </p>
                <h2
                  id="services-heading"
                  style={{ transitionDelay: '60ms' }}
                  className="reveal-on-scroll font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]"
                >
                  Services
                </h2>
                <p
                  style={{ transitionDelay: '100ms' }}
                  className="reveal-on-scroll text-sm sm:text-base text-slate-300 leading-relaxed"
                >
                  Delivering core ICT infrastructure support, regional digital transformation programs, and technical capacity building across Amhara zones and towns.
                </p>
                <div style={{ transitionDelay: '140ms' }} className="reveal-on-scroll pt-2">
                  <a
                    href="#contact"
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0072BC] rounded-lg hover:bg-[#005A9C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Request Bureau Support
                  </a>
                </div>
              </div>

              <ul className="lg:col-span-8 divide-y divide-white/10 border-t border-b border-white/10 list-none m-0 p-0">
                {SERVICES.map((service, idx) => (
                  <li
                    key={service.index}
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    className="reveal-on-scroll py-5 sm:py-7 lg:py-8 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8"
                  >
                    <span className="font-mono text-sm font-semibold text-[#38A3E8] tabular-nums shrink-0">
                      {service.index}.
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                        {service.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4: Contact Details (Bahir Dar) & Social Channels */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6 sm:gap-8">
              <div className="flex flex-col gap-2.5 sm:gap-3">
                <p className="reveal-on-scroll text-xs font-medium text-[#38A3E8]">
                  Headquarters · Amhara Region
                </p>
                <h2
                  id="contact-heading"
                  style={{ transitionDelay: '60ms' }}
                  className="reveal-on-scroll font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]"
                >
                  Contact Details (Bahir Dar)
                </h2>
              </div>

              <div
                style={{ transitionDelay: '80ms' }}
                className="reveal-on-scroll border border-[#0072BC]/45 rounded-xl p-5 sm:p-8 flex flex-col gap-6"
              >
                <address className="not-italic flex flex-col gap-6">
                  <div className="reveal-on-scroll flex items-start gap-3.5 sm:gap-4">
                    <MapPin
                      className="w-5 h-5 text-[#38A3E8] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-semibold text-slate-400">
                        Location
                      </span>
                      <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                        Mulualem Rd / Unison area, Bahir Dar 6000, Amhara Region, Ethiopia
                      </p>
                    </div>
                  </div>

                  <div
                    style={{ transitionDelay: '120ms' }}
                    className="reveal-on-scroll flex items-start gap-3.5 sm:gap-4 pt-5 border-t border-white/10"
                  >
                    <Phone
                      className="w-5 h-5 text-[#38A3E8] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-2 w-full min-w-0">
                      <span className="text-xs font-semibold text-slate-400">
                        Phone
                      </span>
                      <div className="flex flex-col gap-2.5">
                        {PHONES.map((phone) => (
                          <div
                            key={phone.display}
                            className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base"
                          >
                            <a
                              href={phone.href}
                              className="min-h-[36px] inline-flex items-center font-mono font-medium text-white hover:text-[#38A3E8] transition-colors tabular-nums"
                            >
                              {phone.display}
                            </a>
                            <span className="text-xs text-slate-400">
                              {phone.note}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </address>

                <nav
                  aria-label="Official Social Channels"
                  className="pt-5 border-t border-white/10 flex flex-col gap-3"
                >
                  <span className="reveal-on-scroll text-xs font-semibold text-slate-400">
                    Official Social Channels
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-wrap items-center gap-2.5 sm:gap-3">
                    {SOCIALS.map((social, idx) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          style={{ transitionDelay: `${idx * 50}ms` }}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="reveal-on-scroll min-h-[44px] inline-flex items-center justify-between lg:justify-start gap-2 px-3.5 py-2.5 text-sm font-medium text-slate-200 border border-[#0072BC]/45 rounded-lg hover:border-[#38A3E8] hover:text-[#38A3E8] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{social.name}</span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </nav>
              </div>
            </div>

            <div
              style={{ transitionDelay: '100ms' }}
              className="reveal-on-scroll lg:col-span-6 border border-[#0072BC]/45 rounded-xl p-5 sm:p-8"
            >
              <h3 className="reveal-on-scroll font-display text-lg sm:text-xl font-semibold text-white mb-2">
                Send an Inquiry
              </h3>
              <p
                style={{ transitionDelay: '60ms' }}
                className="reveal-on-scroll text-sm text-slate-300 mb-6 leading-relaxed"
              >
                Reach the Innovation and Technology of Amhara Bureau regarding digital systems, training programs, or regional initiatives.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="p-5 sm:p-6 rounded-xl border border-[#0072BC]/45 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2 text-[#38A3E8] font-semibold">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Inquiry Recorded</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Thank you for contacting the Innovation and Technology of Amhara Bureau. For immediate switchboard assistance in Bahir Dar, please call 058-226-3759.
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-2 min-h-[44px] px-4 py-2 text-xs font-semibold text-slate-200 border border-white/20 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} noValidate className="flex flex-col gap-4">
                  <div className="reveal-on-scroll grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="inquiry-name"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-400 bg-transparent border border-white/20 rounded-lg focus:outline-none focus:border-[#38A3E8] focus:ring-1 focus:ring-[#38A3E8]"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="inquiry-contact"
                        className="text-xs font-semibold text-slate-300"
                      >
                        Phone or Email
                      </label>
                      <input
                        id="inquiry-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+251 ... or email"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-400 bg-transparent border border-white/20 rounded-lg focus:outline-none focus:border-[#38A3E8] focus:ring-1 focus:ring-[#38A3E8]"
                        required
                      />
                    </div>
                  </div>

                  <div
                    style={{ transitionDelay: '80ms' }}
                    className="reveal-on-scroll flex flex-col gap-1.5"
                  >
                    <label
                      htmlFor="inquiry-topic"
                      className="text-xs font-semibold text-slate-300"
                    >
                      Service / Initiative Area
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm text-white bg-transparent border border-white/20 rounded-lg focus:outline-none focus:border-[#38A3E8] focus:ring-1 focus:ring-[#38A3E8]"
                    >
                      <option
                        value="Technology Training & Capacity Building"
                        className="bg-black text-white"
                      >
                        Technology Training &amp; Capacity Building
                      </option>
                      <option value="ICT & Digital System Support" className="bg-black text-white">
                        ICT &amp; Digital System Support
                      </option>
                      <option
                        value="Innovation & Digital Transformation Programs"
                        className="bg-black text-white"
                      >
                        Innovation &amp; Digital Transformation Programs
                      </option>
                      <option
                        value="Digital Hub / Infrastructure Initiatives"
                        className="bg-black text-white"
                      >
                        Digital Hub / Infrastructure Initiatives
                      </option>
                    </select>
                  </div>

                  <div
                    style={{ transitionDelay: '120ms' }}
                    className="reveal-on-scroll flex flex-col gap-1.5"
                  >
                    <label
                      htmlFor="inquiry-message"
                      className="text-xs font-semibold text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your request or institutional inquiry..."
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-400 bg-transparent border border-white/20 rounded-lg focus:outline-none focus:border-[#38A3E8] focus:ring-1 focus:ring-[#38A3E8] resize-y"
                      required
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-400">
                      {error}
                    </p>
                  )}

                  <div
                    style={{ transitionDelay: '160ms' }}
                    className="reveal-on-scroll pt-1"
                  >
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#0072BC] rounded-lg hover:bg-[#005A9C] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Submit Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Semantic HTML Footer */}
      <footer className="relative z-10 border-t border-[#0072BC]/45">
        <div className="reveal-on-scroll max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg p-1.5 shrink-0">
              <img
                src="/assets/aistudio/logo_84166b92.webp"
                alt="Innovation and Technology of Amhara Bureau"
                className="h-8 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold text-white">
                Innovation and Technology of Amhara Bureau
              </span>
              <span className="text-xs text-slate-400">
                Mulualem Rd / Unison area, Bahir Dar 6000, Amhara Region, Ethiopia
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 text-xs font-medium text-slate-300"
          >
            <a href="#mission" className="py-1 hover:text-[#38A3E8] transition-colors">
              Mission
            </a>
            <a href="#departments" className="py-1 hover:text-[#38A3E8] transition-colors">
              Departments
            </a>
            <a href="#services" className="py-1 hover:text-[#38A3E8] transition-colors">
              Services
            </a>
            <a href="#contact" className="py-1 hover:text-[#38A3E8] transition-colors">
              Contact
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-slate-600">
              ·
            </span>
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="py-1 hover:text-[#38A3E8] transition-colors"
              >
                {social.name}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

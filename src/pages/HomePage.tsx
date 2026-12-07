import { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  Check, 
  ShieldCheck, 
  Coffee, 
  Users, 
  Building2,
  CalendarCheck2,
  Eye,
  Box,
  Wifi,
  Zap,
  Armchair,
  Video,
  Printer,
  Wind,
  PhoneCall
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BRAND_CONFIG, 
  IMAGES, 
  MEMBERSHIP_PLANS, 
  TESTIMONIALS,
  AMENITIES_LIST
} from '../data/siteData';
import { FloatingGeometry3D } from '../components/3d/FloatingGeometry3D';
import { CardTilt } from '../components/animations/CardTilt';
import { TextReveal } from '../components/animations/TextReveal';
import { AnimatedCounter } from '../components/animations/AnimatedCounter';

const HeroWorkspace3D = lazy(() => import('../components/3d/HeroWorkspace3D'));

interface HomePageProps {
  onOpenTourModal: () => void;
}

export function HomePage({ onOpenTourModal }: HomePageProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [heroMode, setHeroMode] = useState<'3d' | 'photo'>('3d');

  const showcaseImages = [
    {
      title: "Executive Private Suites",
      category: "Dedicated Suite",
      src: IMAGES.privateOffice,
      desc: "Fluted glass partitions and custom oak workstations for deep, uninterrupted creative focus."
    },
    {
      title: "Specialty Hospitality Lounge",
      category: "Social Atrium",
      src: IMAGES.loungeCafe,
      desc: "Handcrafted espresso, velvet armchairs, and warm indirect cove lighting for spontaneous dialogue."
    },
    {
      title: "Shared Workstation Floors",
      category: "Open Collaboration",
      src: IMAGES.openDesk,
      desc: "Expansive solid oak communal tables engineered with hidden power channels and natural daylight."
    },
    {
      title: "Amphitheater & Event Forum",
      category: "Keynote & Panels",
      src: IMAGES.eventSpace,
      desc: "Tiered oak amphitheater with acoustic baffles designed for presentations, salons, and workshops."
    }
  ];

  const amenityIcons: Record<string, React.ReactNode> = {
    Wifi: <Wifi className="w-5 h-5 text-[#B28B61]" />,
    Armchair: <Armchair className="w-5 h-5 text-[#B28B61]" />,
    Video: <Video className="w-5 h-5 text-[#B28B61]" />,
    Zap: <Zap className="w-5 h-5 text-[#B28B61]" />,
    Printer: <Printer className="w-5 h-5 text-[#B28B61]" />,
    Coffee: <Coffee className="w-5 h-5 text-[#B28B61]" />,
    Wind: <Wind className="w-5 h-5 text-[#B28B61]" />,
    PhoneCall: <PhoneCall className="w-5 h-5 text-[#B28B61]" />
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#172A45]">
        {/* Layer 1: Interactive 3D Canvas / Photo Background */}
        <div className="absolute inset-0 z-0 transition-opacity duration-700">
          {heroMode === '3d' ? (
            <div className="w-full h-full relative">
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center bg-[#0D1B2A]">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#B28B61] animate-pulse">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#B28B61]" />
                      <span>Loading 3D Architectural Scene...</span>
                    </div>
                  </div>
                }
              >
                <HeroWorkspace3D />
              </Suspense>
              {/* Subtle architectural gradient overlay to maintain text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#172A45] via-[#172A45]/50 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#172A45]/80 via-transparent to-[#172A45]/70 pointer-events-none" />
            </div>
          ) : (
            <div className="w-full h-full relative">
              <img
                src={IMAGES.hero}
                alt="The Open Theory premium co-working interior"
                className="w-full h-full object-cover object-center animate-in fade-in duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#172A45]/95 via-[#172A45]/75 to-[#172A45]/45" />
              <div className="absolute inset-0 bg-[#172A45]/20 backdrop-brightness-[0.85]" />
            </div>
          )}
        </div>

        {/* View Mode Toggle Switch (3D vs Photography) */}
        <div className="absolute top-6 right-6 z-30">
          <div className="inline-flex p-1 rounded-sm bg-[#172A45]/80 backdrop-blur-md border border-[#B28B61]/40 shadow-xl">
            <button
              onClick={() => setHeroMode('3d')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-xs transition-all cursor-pointer ${
                heroMode === '3d'
                  ? 'bg-[#B28B61] text-white shadow-xs'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>3D Studio</span>
            </button>
            <button
              onClick={() => setHeroMode('photo')}
              className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-xs transition-all cursor-pointer ${
                heroMode === 'photo'
                  ? 'bg-[#B28B61] text-white shadow-xs'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Photo View</span>
            </button>
          </div>
        </div>

        {/* Hero Content Box */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 py-24 sm:py-32 text-center text-white pointer-events-none">
          {/* Official Emblem & Tagline with Motion entrance */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center mb-8 pointer-events-auto"
          >
            <div className="mb-4 p-2 rounded-xs bg-[#172A45]/90 backdrop-blur-md border border-[#B28B61]/50 shadow-2xl">
              <img 
                src={BRAND_CONFIG.logo} 
                alt="The Open Theory Emblem" 
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-xs" 
              />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-white/10 backdrop-blur-md border border-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B28B61] animate-ping" />
              <span className="font-display italic tracking-[0.25em] text-[#F7F3EE] text-xs uppercase font-medium">
                {BRAND_CONFIG.tagline}
              </span>
            </div>
          </motion.div>

          {/* Main Editorial Heading with Text Reveal */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-6 text-balance max-w-4xl mx-auto pointer-events-auto">
            <TextReveal text="A Space Where Ideas Find Their Place." delay={0.2} />
          </h1>

          {/* Supporting Text */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-neutral-200 font-light max-w-2xl mx-auto mb-10 leading-relaxed font-body pointer-events-auto"
          >
            {BRAND_CONFIG.description}
          </motion.p>

          {/* Hero CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 pointer-events-auto"
          >
            <Link
              to="/spaces"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#B28B61] hover:bg-[#8E6A44] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-all shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 group border border-transparent hover:border-white/30"
            >
              <span>Explore Our Spaces</span>
              <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              onClick={onOpenTourModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 hover:bg-white/25 text-white text-xs font-semibold tracking-widest uppercase rounded-sm backdrop-blur-md border border-white/30 transition-all cursor-pointer hover:scale-105 active:scale-95 group"
            >
              <span>Book a Tour</span>
              <ArrowUpRight className="w-4 h-4 text-[#B28B61] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>

          {/* Animated Factual Numbers Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center pointer-events-auto"
          >
            <div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#B28B61]">
                <AnimatedCounter value={200} suffix="+" />
              </div>
              <div className="text-[11px] uppercase tracking-wider text-neutral-300 mt-1">
                Workstations
              </div>
            </div>

            <div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#B28B61]">
                <AnimatedCounter value={15000} suffix="+" />
              </div>
              <div className="text-[11px] uppercase tracking-wider text-neutral-300 mt-1">
                Sq. Ft. Designed Floor
              </div>
            </div>

            <div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#B28B61]">
                <AnimatedCounter value={1} suffix=" Gbps" />
              </div>
              <div className="text-[11px] uppercase tracking-wider text-neutral-300 mt-1">
                Symmetrical Fiber
              </div>
            </div>

            <div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-[#B28B61]">
                <AnimatedCounter value={100} suffix="%" />
              </div>
              <div className="text-[11px] uppercase tracking-wider text-neutral-300 mt-1">
                Dual Power Backup
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================== 1. THE PHILOSOPHY SECTION ===================== */}
      <section className="py-24 lg:py-32 bg-[#F7F3EE] border-b border-neutral-200/80 relative overflow-hidden">
        {/* Subtle Floating 3D Geometric Background Accent */}
        <div className="absolute -top-12 -right-12 w-80 h-80 opacity-70 pointer-events-none hidden lg:block">
          <FloatingGeometry3D variant="golden" className="w-full h-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block">
                The Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#172A45] leading-tight">
                Work is not a chore. It is an intentional act of creation.
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                Most modern offices were engineered for conformity: sterile cubicles, harsh fluorescent hums, and disposable furniture. We built <strong>The Open Theory</strong> as the architectural antidote.
              </p>
              <p className="text-neutral-600 text-sm leading-relaxed">
                By pairing warm tactile white oak, deep indigo acoustic walls, museum-grade diffused daylight, and an atmosphere of quiet intellectual rigor, we have created an environment where high-caliber professionals do their most impactful work.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#172A45] hover:text-[#B28B61] transition-colors group"
                >
                  <span>Read our complete brand story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <CardTilt maxTilt={5}>
                <div className="relative rounded-sm overflow-hidden shadow-2xl border border-neutral-300/80 group">
                  <img
                    src={IMAGES.privateOffice}
                    alt="Executive private office suite at The Open Theory"
                    className="w-full h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-[#172A45]/90 via-[#172A45]/60 to-transparent text-white">
                    <div className="text-xs uppercase tracking-widest text-[#B28B61] font-semibold">
                      Architectural Details
                    </div>
                    <div className="text-base font-display mt-1">
                      Custom solid oak millwork, double-glazed fluted acoustic partitions, and Herman Miller seating.
                    </div>
                  </div>
                </div>
              </CardTilt>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== 2. THREE PILLARS: WORK, CREATE, GROW ===================== */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-3">
              Holistic Environment
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#172A45]">
              More Than Just a Workspace
            </h2>
            <p className="mt-4 text-neutral-600 text-base leading-relaxed">
              We eliminated the friction between focus, wellness, and collaboration. Every square foot at The Open Theory serves a deliberate purpose in your daily cognitive rhythm.
            </p>
          </motion.div>

          {/* Cards with 3D Tilt & Staggered Viewport Entrance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Work */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <CardTilt className="h-full">
                <div className="p-8 sm:p-10 rounded-sm bg-[#F7F3EE] border border-neutral-200/90 flex flex-col justify-between hover:border-[#B28B61] transition-all duration-300 group h-full shadow-xs hover:shadow-xl">
                  <div>
                    <div className="w-12 h-12 rounded-sm bg-[#172A45] text-[#B28B61] flex items-center justify-center font-display text-lg font-bold mb-6 group-hover:bg-[#B28B61] group-hover:text-white transition-colors shadow-sm">
                      01
                    </div>
                    <h3 className="text-2xl font-display font-medium text-[#172A45] mb-3">
                      Work
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B28B61] mb-4">
                      Ergonomics & Uncompromising Focus
                    </p>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      Deep work requires an absence of cognitive drag. We provide symmetrical 1 Gbps fiber, custom sound-absorbing ceiling baffles, dedicated quiet library zones, and acoustic phone booths for seamless private calls.
                    </p>
                  </div>
                  <ul className="mt-8 pt-6 border-t border-neutral-300/60 space-y-2.5 text-xs text-neutral-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Dual redundant enterprise fiber</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Acoustically isolated phone pods</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Silent library reading desks</span>
                    </li>
                  </ul>
                </div>
              </CardTilt>
            </motion.div>

            {/* Card 2: Create */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <CardTilt className="h-full">
                <div className="p-8 sm:p-10 rounded-sm bg-[#F7F3EE] border border-neutral-200/90 flex flex-col justify-between hover:border-[#B28B61] transition-all duration-300 group h-full shadow-xs hover:shadow-xl">
                  <div>
                    <div className="w-12 h-12 rounded-sm bg-[#172A45] text-[#B28B61] flex items-center justify-center font-display text-lg font-bold mb-6 group-hover:bg-[#B28B61] group-hover:text-white transition-colors shadow-sm">
                      02
                    </div>
                    <h3 className="text-2xl font-display font-medium text-[#172A45] mb-3">
                      Create
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B28B61] mb-4">
                      Atmosphere Engineered for Breakthroughs
                    </p>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      Surround yourself with natural materials that calm the nervous system: tactile oak grain, curated architectural monographs, museum lighting, and an in-house espresso bar brewing single-origin roasts daily.
                    </p>
                  </div>
                  <ul className="mt-8 pt-6 border-t border-neutral-300/60 space-y-2.5 text-xs text-neutral-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Full-spectrum circadian daylighting</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Specialty pour-over & espresso bar</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Curated design & theory library</span>
                    </li>
                  </ul>
                </div>
              </CardTilt>
            </motion.div>

            {/* Card 3: Grow */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <CardTilt className="h-full">
                <div className="p-8 sm:p-10 rounded-sm bg-[#F7F3EE] border border-neutral-200/90 flex flex-col justify-between hover:border-[#B28B61] transition-all duration-300 group h-full shadow-xs hover:shadow-xl">
                  <div>
                    <div className="w-12 h-12 rounded-sm bg-[#172A45] text-[#B28B61] flex items-center justify-center font-display text-lg font-bold mb-6 group-hover:bg-[#B28B61] group-hover:text-white transition-colors shadow-sm">
                      03
                    </div>
                    <h3 className="text-2xl font-display font-medium text-[#172A45] mb-3">
                      Grow
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B28B61] mb-4">
                      A Curated Collective of Peers
                    </p>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      You are the average of the room you inhabit. Join founders, venture architects, published authors, and pioneering engineers who value substantive conversations over superficial speed networking.
                    </p>
                  </div>
                  <ul className="mt-8 pt-6 border-t border-neutral-300/60 space-y-2.5 text-xs text-neutral-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Intimate member salon dinners</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Investor & founder pitch masterclasses</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#B28B61]" />
                      <span>Curated peer introductions</span>
                    </li>
                  </ul>
                </div>
              </CardTilt>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== 3. INTERACTIVE WORKSPACE SHOWCASE ===================== */}
      <section className="py-24 bg-[#172A45] text-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
                Floor Plans & Environments
              </span>
              <h2 className="text-3xl sm:text-4xl font-display text-white">
                Inside The Open Theory
              </h2>
            </motion.div>
            <Link
              to="/spaces"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B28B61] hover:text-white transition-colors group"
            >
              <span>View All 6 Space Configurations</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Interactive Visual Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Main Stage Display */}
            <div className="lg:col-span-8 relative rounded-sm overflow-hidden shadow-2xl border border-neutral-700 aspect-16/10 group">
              <img
                src={showcaseImages[activeImageIndex].src}
                alt={showcaseImages[activeImageIndex].title}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-[#B28B61] font-semibold block">
                  {showcaseImages[activeImageIndex].category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-display mt-1">
                  {showcaseImages[activeImageIndex].title}
                </h3>
                <p className="text-sm text-neutral-300 mt-2 max-w-xl leading-relaxed">
                  {showcaseImages[activeImageIndex].desc}
                </p>
              </div>
            </div>

            {/* Selector Column */}
            <div className="lg:col-span-4 space-y-3">
              {showcaseImages.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-full text-left p-4 rounded-sm border transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'bg-white/15 border-[#B28B61] text-white shadow-md'
                      : 'bg-white/5 border-neutral-800 text-neutral-400 hover:bg-white/10 hover:text-neutral-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#B28B61]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {item.category}
                    </span>
                  </div>
                  <div className="text-base font-display font-medium text-white mt-1">
                    {item.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 4. FACILITIES & AMENITIES GRID ===================== */}
      <section className="py-24 bg-[#F7F3EE] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
              Uncompromised Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#172A45]">
              Designed for Flow State
            </h2>
            <p className="mt-4 text-neutral-600 text-base leading-relaxed">
              Every facility was engineered with enterprise reliability and architectural refinement in mind.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AMENITIES_LIST.map((amenity, idx) => (
              <motion.div
                key={amenity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <CardTilt className="h-full">
                  <div className="p-6 rounded-sm bg-white border border-neutral-200/90 hover:border-[#B28B61] transition-all duration-300 h-full flex flex-col justify-between group shadow-xs hover:shadow-md">
                    <div>
                      <div className="w-10 h-10 rounded-sm bg-[#172A45] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#B28B61] transition-all">
                        {amenityIcons[amenity.icon] || <Sparkles className="w-5 h-5 text-[#B28B61]" />}
                      </div>
                      <h4 className="text-base font-semibold text-[#172A45] mb-2 font-display">
                        {amenity.title}
                      </h4>
                      <p className="text-xs text-neutral-600 leading-relaxed">
                        {amenity.description}
                      </p>
                    </div>
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 5. WHY VISIONARY TEAMS CHOOSE US ===================== */}
      <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
        {/* Subtle Frosted Floating 3D Accent */}
        <div className="absolute bottom-6 left-6 w-72 h-72 opacity-50 pointer-events-none hidden lg:block">
          <FloatingGeometry3D variant="frosted" className="w-full h-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block">
                The Distinction
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#172A45] leading-tight">
                Why Visionary Teams Choose The Open Theory
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                We believe your physical surroundings directly influence the scale and clarity of your thinking. Every detail in our space was vetted by architects and workplace psychologists.
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-[#F7F3EE] text-[#B28B61] flex items-center justify-center shrink-0 border border-neutral-200">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#172A45]">
                      Acoustic Isolation & Decibel Discipline
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                      Custom acoustic ceiling felt, double-pane glass, and designated phone booths guarantee that private calls never compromise shared quiet zones.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-[#F7F3EE] text-[#B28B61] flex items-center justify-center shrink-0 border border-neutral-200">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#172A45]">
                      Hospitality-First Concierge
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                      Our front desk concierge warmly receives your clients, manages package delivery, coordinates catering, and brews barista-quality espresso.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-[#F7F3EE] text-[#B28B61] flex items-center justify-center shrink-0 border border-neutral-200">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[#172A45]">
                      Zero-Gimmick Community
                    </h4>
                    <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                      No forced pizza parties or loud arcade distractions. Only meaningful masterclasses, architectural salon dinners, and genuine peer connections.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6"
            >
              <CardTilt maxTilt={4}>
                <div className="relative rounded-sm overflow-hidden shadow-2xl border border-neutral-200 group">
                  <img
                    src={IMAGES.loungeCafe}
                    alt="Specialty hospitality lounge at The Open Theory"
                    className="w-full h-[520px] object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-[#172A45] text-white p-6 rounded-sm shadow-2xl max-w-xs border border-neutral-700 hidden sm:block">
                    <div className="font-display text-2xl text-[#B28B61]">1 Gbps</div>
                    <div className="text-xs text-neutral-300 mt-1">
                      Redundant Symmetrical Fiber with 99.99% uptime guarantee.
                    </div>
                  </div>
                </div>
              </CardTilt>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== 6. MEMBERSHIP PREVIEW ===================== */}
      <section className="py-24 bg-[#F7F3EE] border-t border-b border-neutral-200/90">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
              Transparent & Flexible
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#172A45]">
              Membership Options
            </h2>
            <p className="mt-4 text-neutral-600 text-sm sm:text-base leading-relaxed">
              Whether you need agile hot desk access or an executive private suite, our memberships adapt to your rhythm.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <CardTilt className="h-full">
                  <div
                    className={`bg-white p-8 rounded-sm border flex flex-col justify-between transition-all duration-300 relative h-full shadow-sm hover:shadow-xl ${
                      plan.popular
                        ? 'border-[#B28B61] ring-1 ring-[#B28B61]'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-0.5 bg-[#B28B61] text-white text-[11px] font-semibold tracking-wider uppercase rounded-xs shadow-xs">
                        Most Popular
                      </div>
                    )}

                    <div>
                      <h3 className="text-2xl font-display text-[#172A45] mb-1">
                        {plan.name}
                      </h3>
                      <p className="text-xs text-[#B28B61] font-medium uppercase tracking-wider mb-4">
                        {plan.tagline}
                      </p>
                      <p className="text-xs text-neutral-500 mb-6 leading-relaxed">
                        {plan.description}
                      </p>

                      <div className="py-4 border-y border-neutral-100 mb-6">
                        <span className="text-xs uppercase tracking-wider text-neutral-400 block">
                          Rates
                        </span>
                        <span className="text-xl font-display font-semibold text-[#172A45]">
                          {plan.pricingPlaceholder}
                        </span>
                        <span className="text-xs text-neutral-500 block mt-0.5">
                          {plan.period}
                        </span>
                      </div>

                      <div className="space-y-3 mb-8">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-700 block">
                          Included Amenities:
                        </span>
                        {plan.features.slice(0, 4).map((f, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-neutral-600">
                            <Check className="w-3.5 h-3.5 text-[#B28B61] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-neutral-100">
                      <Link
                        to="/membership"
                        className="w-full block py-3 px-4 text-center text-xs font-semibold tracking-wider uppercase rounded-sm bg-[#172A45] text-white hover:bg-[#122035] transition-colors"
                      >
                        View Plan Details
                      </Link>
                      <button
                        onClick={onOpenTourModal}
                        className="w-full block py-2.5 px-4 text-center text-xs font-medium tracking-wider uppercase rounded-sm border border-neutral-300 text-neutral-700 hover:border-[#B28B61] hover:text-[#172A45] transition-colors cursor-pointer"
                      >
                        Book a Tour First
                      </button>
                    </div>
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/membership"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#172A45] hover:text-[#B28B61] transition-colors group"
            >
              <span>Explore full membership comparison table & FAQs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================== 7. COMMUNITY SECTION ===================== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
                Member Collective
              </span>
              <h2 className="text-3xl sm:text-4xl font-display text-[#172A45]">
                A Community Built on Shared Ambition
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
                Our members are founders, architectural directors, venture investors, writers, and technical fellows. We foster organic collaboration through intentional cultural programming.
              </p>
            </div>
          </div>

          {/* Testimonial Cards with 3D Tilt */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <CardTilt className="h-full">
                  <div className="p-8 rounded-sm bg-[#F7F3EE] border border-neutral-200/80 flex flex-col justify-between h-full shadow-xs hover:shadow-md">
                    <div>
                      <div className="text-xs text-[#B28B61] uppercase tracking-widest font-semibold mb-4">
                        {t.space}
                      </div>
                      <p className="text-sm font-display italic text-[#172A45] leading-relaxed mb-6">
                        "{t.quote}"
                      </p>
                    </div>
                    <div className="pt-4 border-t border-neutral-300/60">
                      <div className="text-sm font-semibold text-[#172A45]">
                        {t.author}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {t.role} · {t.company}
                      </div>
                    </div>
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 8. FINAL CTA ===================== */}
      <section className="py-20 lg:py-28 bg-[#172A45] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#B28B61_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-3">
            Come In For An Espresso
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-light leading-tight text-white mb-6">
            Experience The Open Theory in Person
          </h2>
          <p className="text-neutral-200 text-base max-w-2xl mx-auto mb-10 leading-relaxed font-body">
            Photos tell only half the story. Walk the solid oak floors, test the ergonomic seating, and feel the calm acoustic presence that allows transformative work to happen.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenTourModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#B28B61] hover:bg-[#8E6A44] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-all shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 cursor-pointer group"
            >
              <CalendarCheck2 className="w-4 h-4 text-white" />
              <span>Book Your Private Tour</span>
            </button>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent hover:bg-white/10 text-white text-xs font-semibold tracking-widest uppercase rounded-sm border border-white/30 transition-all text-center hover:scale-105 active:scale-95"
            >
              <span>Speak to Concierge</span>
            </Link>
          </div>

          <div className="mt-8 text-xs text-neutral-400">
            Tours scheduled Monday through Friday · Complimentary day pass included
          </div>
        </div>
      </section>
    </div>
  );
}

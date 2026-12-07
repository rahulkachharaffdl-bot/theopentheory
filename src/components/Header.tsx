import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_CONFIG } from '../data/siteData';

interface HeaderProps {
  onOpenTourModal: () => void;
}

export function Header({ onOpenTourModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Spaces', path: '/spaces' },
    { name: 'Membership', path: '/membership' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const isHeroHome = location.pathname === '/' && !isScrolled;

  return (
    <>
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isHeroHome
            ? 'bg-[#172A45]/85 backdrop-blur-md border-b border-white/15 text-white'
            : 'bg-white/95 backdrop-blur-md border-b border-neutral-200/80 text-[#172A45] shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark with Official Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-3 shrink-0 group"
          >
            <img 
              src={BRAND_CONFIG.logo} 
              alt="The Open Theory Logo" 
              className={`w-10 h-10 object-contain rounded-xs shadow-xs group-hover:scale-105 transition-transform duration-200 border ${
                isHeroHome ? 'border-white/30' : 'border-neutral-200/60'
              }`}
            />
            <span 
              className={`font-display text-lg sm:text-xl font-bold tracking-[0.18em] uppercase whitespace-nowrap transition-colors ${
                isHeroHome ? 'text-white' : 'text-[#172A45]'
              }`}
            >
              {BRAND_CONFIG.name}
            </span>
          </Link>

          {/* Zone 2: Navigation Links with Animated Underline */}
          <nav 
            className="hidden md:flex items-center gap-2 text-sm font-medium"
            onMouseLeave={() => setHoveredPath(null)}
          >
            {navLinks.map((link) => {
              const active = isActive(link.path);
              const isHovered = hoveredPath === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onMouseEnter={() => setHoveredPath(link.path)}
                  className={`relative px-4 py-2 tracking-wide transition-colors whitespace-nowrap shrink-0 rounded-sm ${
                    isHeroHome
                      ? active ? 'text-[#B28B61] font-semibold' : 'text-neutral-200 hover:text-white'
                      : active ? 'text-[#172A45] font-semibold' : 'text-neutral-600 hover:text-[#172A45]'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>

                  {/* Active Indicator Underline */}
                  {active && (
                    <motion.span 
                      layoutId="nav-active-pill"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#B28B61] rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}

                  {/* Hover Glider Background */}
                  {isHovered && !active && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className={`absolute inset-0 rounded-sm pointer-events-none ${
                        isHeroHome ? 'bg-white/10' : 'bg-neutral-100'
                      }`}
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={onOpenTourModal}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#B28B61] hover:bg-[#8E6A44] rounded-sm transition-all duration-200 shadow-xs hover:shadow-md cursor-pointer whitespace-nowrap shrink-0 group border border-transparent hover:border-white/30 active:scale-95"
            >
              <span>Book a Tour</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-sm transition-colors ${
                isHeroHome 
                  ? 'text-white hover:bg-white/10' 
                  : 'text-neutral-800 hover:bg-neutral-100 hover:text-[#172A45]'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-50 md:hidden flex flex-col justify-between bg-[#172A45]/98 backdrop-blur-xl text-white p-6 pt-24"
          >
            <div className="absolute top-5 right-6">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-neutral-300 hover:text-white"
                aria-label="Close menu"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-neutral-700/60">
                <img 
                  src={BRAND_CONFIG.logo} 
                  alt="The Open Theory Logo" 
                  className="w-10 h-10 object-contain rounded-xs border border-white/20"
                />
                <div>
                  <span className="font-display text-base font-bold tracking-[0.16em] text-white uppercase block">
                    {BRAND_CONFIG.name}
                  </span>
                  <span className="text-[11px] text-[#B28B61] italic">
                    {BRAND_CONFIG.tagline}
                  </span>
                </div>
              </div>
              <div className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold mb-2">
                Navigation
              </div>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-2xl font-display tracking-wide transition-colors block ${
                        isActive(link.path)
                          ? 'text-[#B28B61] font-semibold pl-2 border-l-2 border-[#B28B61]'
                          : 'text-neutral-200 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="pt-8 border-t border-neutral-700/60 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTourModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-semibold tracking-widest uppercase bg-[#B28B61] text-white hover:bg-[#8E6A44] transition-colors rounded-sm shadow-md"
              >
                <span>Book an In-Person Tour</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="text-xs text-neutral-400 text-center">
                {BRAND_CONFIG.phone} · {BRAND_CONFIG.email}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

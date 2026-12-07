import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, ArrowRight, Instagram } from 'lucide-react';
import { BRAND_CONFIG, SPACES_DATA } from '../data/siteData';

interface FooterProps {
  onOpenTourModal: () => void;
}

export function Footer({ onOpenTourModal }: FooterProps) {
  return (
    <footer className="bg-[#172A45] text-white pt-20 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top Tier: Pre-footer editorial banner */}
        <div className="pb-16 mb-16 border-b border-neutral-700/50 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-3">
              Experience The Sanctuary
            </span>
            <h2 className="text-3xl lg:text-4xl font-display font-light text-white tracking-tight leading-tight">
              Ready to elevate your daily work ritual?
            </h2>
            <p className="mt-3 text-neutral-300 text-sm leading-relaxed">
              Step into an environment where architectural calm meets relentless productivity. Tours available daily in Udaipur.
            </p>
          </div>
          <button
            onClick={onOpenTourModal}
            className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#B28B61] hover:bg-[#8E6A44] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-all shadow-md group cursor-pointer shrink-0"
          >
            <span>Schedule a Private Tour</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-neutral-700/40">
          {/* Col 1 & 2: Brand Story */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img 
                src={BRAND_CONFIG.logo} 
                alt="The Open Theory Logo" 
                className="w-10 h-10 object-contain rounded-xs border border-white/20 group-hover:scale-105 transition-transform"
              />
              <span className="font-display text-xl font-bold tracking-[0.2em] text-white uppercase">
                {BRAND_CONFIG.name}
              </span>
            </Link>
            <p className="text-[#B28B61] font-display italic text-lg tracking-wide">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-neutral-300 text-sm leading-relaxed max-w-sm pt-1">
              A thoughtfully designed workspace for people who think differently, create boldly and grow together. Crafted with oak wood warmth, natural acoustics, and bespoke hospitality in Udaipur.
            </p>
            <div className="pt-2 text-xs text-neutral-400">
              Fortune 80, University Road, Udaipur (Rajasthan) · Independent Member Network
            </div>
            {/* Instagram Link Banner */}
            <div className="pt-2">
              <a 
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-white/10 hover:bg-[#B28B61] text-xs font-medium text-neutral-200 hover:text-white transition-all group border border-white/15"
              >
                <Instagram className="w-3.5 h-3.5 text-[#B28B61] group-hover:text-white transition-colors" />
                <span>@{BRAND_CONFIG.instagram}</span>
              </a>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B28B61] mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <Link to="/" className="hover:text-white hover:underline transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline transition-colors">
                  Our Philosophy & Story
                </Link>
              </li>
              <li>
                <Link to="/spaces" className="hover:text-white hover:underline transition-colors">
                  Spaces & Amenities
                </Link>
              </li>
              <li>
                <Link to="/membership" className="hover:text-white hover:underline transition-colors">
                  Membership & Pricing
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline transition-colors">
                  Contact Concierge
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Spaces */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B28B61] mb-5">
              Workspaces
            </h3>
            <ul className="space-y-3 text-sm text-neutral-300">
              {SPACES_DATA.map((space) => (
                <li key={space.id}>
                  <Link 
                    to={`/spaces#${space.id}`}
                    className="hover:text-white hover:underline transition-colors block truncate"
                  >
                    {space.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B28B61] mb-5">
              Location & Contact
            </h3>
            <ul className="space-y-3.5 text-xs text-neutral-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B28B61] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {BRAND_CONFIG.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B28B61] shrink-0" />
                <a href={`tel:${BRAND_CONFIG.phone}`} className="hover:text-white transition-colors font-medium">
                  {BRAND_CONFIG.phoneDisplay} ({BRAND_CONFIG.phone})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B28B61] shrink-0" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-white transition-colors break-all">
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#B28B61] shrink-0" />
                <a 
                  href={BRAND_CONFIG.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors"
                >
                  Instagram: @{BRAND_CONFIG.instagram}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B28B61] shrink-0 mt-0.5" />
                <span className="leading-snug text-neutral-400">
                  Concierge: Mon–Sat, 8am–9pm<br/>
                  24/7 keyless access for members
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Tier: Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span>Oak & Navy Signature Concept</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-neutral-200 transition-colors">Privacy Charter</Link>
            <Link to="/about" className="hover:text-neutral-200 transition-colors">Terms of Membership</Link>
            <Link to="/contact" className="hover:text-neutral-200 transition-colors">Guest Guidelines</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

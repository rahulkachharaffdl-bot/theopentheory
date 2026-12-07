import { useState } from 'react';
import { 
  ArrowRight, 
  Check, 
  Wifi, 
  Armchair, 
  Video, 
  Zap, 
  Printer, 
  Coffee, 
  Wind, 
  PhoneCall, 
  ShieldCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SPACES_DATA, AMENITIES_LIST, SpaceItem } from '../data/siteData';
import { CardTilt } from '../components/animations/CardTilt';
import { FloatingGeometry3D } from '../components/3d/FloatingGeometry3D';
import { TextReveal } from '../components/animations/TextReveal';

interface SpacesPageProps {
  onOpenTourModal: (spaceName?: string) => void;
}

export function SpacesPage({ onOpenTourModal }: SpacesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSpaceForDetails, setActiveSpaceForDetails] = useState<SpaceItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Spaces' },
    { id: 'private', label: 'Private Offices' },
    { id: 'desks', label: 'Desks (Hot & Dedicated)' },
    { id: 'collaborative', label: 'Lounges & Meetings' },
    { id: 'events', label: 'Event Forum' },
  ];

  const filteredSpaces = SPACES_DATA.filter((space) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'private') return space.id === 'private-offices';
    if (selectedCategory === 'desks') return space.id === 'hot-desks' || space.id === 'dedicated-desks';
    if (selectedCategory === 'collaborative') return space.id === 'meeting-rooms' || space.id === 'collaborative-lounges';
    if (selectedCategory === 'events') return space.id === 'event-spaces';
    return true;
  });

  const getAmenityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wifi': return <Wifi className="w-5 h-5 text-[#B28B61]" />;
      case 'Armchair': return <Armchair className="w-5 h-5 text-[#B28B61]" />;
      case 'Video': return <Video className="w-5 h-5 text-[#B28B61]" />;
      case 'Zap': return <Zap className="w-5 h-5 text-[#B28B61]" />;
      case 'Printer': return <Printer className="w-5 h-5 text-[#B28B61]" />;
      case 'Coffee': return <Coffee className="w-5 h-5 text-[#B28B61]" />;
      case 'Wind': return <Wind className="w-5 h-5 text-[#B28B61]" />;
      case 'PhoneCall': return <PhoneCall className="w-5 h-5 text-[#B28B61]" />;
      default: return <ShieldCheck className="w-5 h-5 text-[#B28B61]" />;
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Editorial Header */}
      <section className="bg-[#172A45] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 opacity-25 pointer-events-none hidden lg:block">
          <FloatingGeometry3D variant="dual" className="w-full h-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-4">
              Environments For Every Modality
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-normal tracking-tight text-white leading-tight mb-6">
              <TextReveal text="Find Your Space." delay={0.1} />
            </h1>
            <p className="text-lg text-neutral-300 font-light leading-relaxed">
              Explore six meticulously planned workspaces. From acoustic-isolated private suites to vibrant amphitheaters, each environment is tailored to support distinct phases of creation and focus.
            </p>
          </motion.div>

          {/* Interactive Filter Tabs */}
          <div className="mt-12 flex flex-wrap items-center gap-2 pt-6 border-t border-neutral-700/60">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                  selectedCategory === cat.id
                    ? 'bg-[#B28B61] text-white shadow-md'
                    : 'bg-white/10 text-neutral-300 hover:bg-white/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6 WORKSPACE SECTIONS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-24 lg:space-y-32">
          {filteredSpaces.map((space, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.div
                key={space.id}
                id={space.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7 }}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                {/* Image Col with CardTilt */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <CardTilt maxTilt={4}>
                    <div className="relative rounded-sm overflow-hidden shadow-2xl border border-neutral-200 group">
                      <img
                        src={space.image}
                        alt={space.name}
                        className="w-full h-[380px] sm:h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-[#172A45]/90 backdrop-blur-md px-3 py-1.5 rounded-xs text-[11px] font-semibold uppercase tracking-widest text-[#B28B61]">
                        {space.category}
                      </div>
                      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-xs text-xs font-medium text-[#172A45] shadow-md">
                        Capacity: {space.capacity}
                      </div>
                    </div>
                  </CardTilt>
                </div>

                {/* Content Col */}
                <div className={`lg:col-span-5 space-y-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-2 text-xs text-[#B28B61] uppercase tracking-[0.2em] font-semibold">
                    <span>Space 0{index + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{space.category}</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-display text-[#172A45]">
                    {space.name}
                  </h2>

                  <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                    {space.tagline}
                  </p>

                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {space.description}
                  </p>

                  <div className="bg-[#F7F3EE] p-4 rounded-sm border border-neutral-200/80 text-xs shadow-2xs">
                    <span className="font-semibold text-[#172A45] block mb-1">Ideal For:</span>
                    <span className="text-neutral-600">{space.idealFor}</span>
                  </div>

                  {/* Key Features List */}
                  <div className="space-y-2 pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#172A45] block">
                      Key Highlights:
                    </span>
                    {space.keyFeatures.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-600">
                        <Check className="w-3.5 h-3.5 text-[#B28B61] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      onClick={() => onOpenTourModal(space.name)}
                      className="w-full sm:w-auto px-6 py-3.5 bg-[#172A45] hover:bg-[#122035] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-all shadow-xs hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#B28B61]" />
                    </button>
                    <button
                      onClick={() => setActiveSpaceForDetails(space)}
                      className="w-full sm:w-auto px-5 py-3.5 border border-neutral-300 text-neutral-700 hover:border-[#B28B61] hover:text-[#172A45] text-xs font-medium tracking-wider uppercase rounded-sm transition-all text-center cursor-pointer active:scale-95"
                    >
                      View Specs
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* AMENITIES SECTION */}
      <section className="py-24 bg-[#F7F3EE] border-t border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mb-16"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
              Comprehensive Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#172A45]">
              Designed for Uncompromising Work
            </h2>
            <p className="mt-4 text-neutral-600 text-sm sm:text-base leading-relaxed">
              Every amenity at The Open Theory was selected to eliminate logistical friction, so you can channel 100% of your energy into your craft.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AMENITIES_LIST.map((amenity, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <CardTilt className="h-full">
                  <div className="bg-white p-7 rounded-sm border border-neutral-200 shadow-xs hover:border-[#B28B61] transition-all duration-300 space-y-3 h-full">
                    <div className="w-10 h-10 rounded-sm bg-[#172A45] flex items-center justify-center">
                      {getAmenityIcon(amenity.icon)}
                    </div>
                    <h3 className="text-base font-display font-medium text-[#172A45]">
                      {amenity.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </div>

          {/* Sample Offerings Disclaimer per instructions */}
          <div className="mt-12 p-4 rounded-sm bg-neutral-200/60 border border-neutral-300/80 text-[11px] text-neutral-600 flex items-center justify-between flex-wrap gap-2">
            <span>
              <strong>Note on Offerings:</strong> Amenities and equipment listed are representative standard specifications for The Open Theory flagship suites and can be customized upon request.
            </span>
            <button
              onClick={() => onOpenTourModal()}
              className="text-[#172A45] font-semibold hover:text-[#B28B61] underline text-xs cursor-pointer"
            >
              Verify Specific Floor Plan
            </button>
          </div>
        </div>
      </section>

      {/* SPACE SPECS MODAL WITH ANIMATEPRESENCE */}
      <AnimatePresence>
        {activeSpaceForDetails && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172A45]/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white max-w-lg w-full rounded-sm shadow-2xl p-6 border border-neutral-200 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                <h3 className="text-xl font-display text-[#172A45]">
                  {activeSpaceForDetails.name} Specifications
                </h3>
                <button
                  onClick={() => setActiveSpaceForDetails(null)}
                  className="text-neutral-400 hover:text-neutral-700 text-sm font-semibold cursor-pointer"
                >
                  ✕
                </button>
              </div>
              
              <p className="text-xs text-neutral-600 leading-relaxed">
                {activeSpaceForDetails.details}
              </p>

              <div className="bg-[#F7F3EE] p-4 rounded-sm space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="font-semibold text-[#172A45]">Capacity:</span>
                  <span>{activeSpaceForDetails.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-[#172A45]">Term Flexibility:</span>
                  <span>Monthly, Quarterly, or Annual</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-[#172A45]">Access Window:</span>
                  <span>24/7 Keyless (Members) / Mon–Fri 7am–9pm</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-[#172A45]">Pricing:</span>
                  <span className="text-[#B28B61] font-semibold">{activeSpaceForDetails.pricingPlaceholder}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  onClick={() => {
                    const spaceName = activeSpaceForDetails.name;
                    setActiveSpaceForDetails(null);
                    onOpenTourModal(spaceName);
                  }}
                  className="px-5 py-2.5 bg-[#172A45] hover:bg-[#122035] text-white text-xs font-semibold tracking-wider uppercase rounded-sm cursor-pointer shadow-sm hover:shadow"
                >
                  Enquire for This Space
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

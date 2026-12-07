import { useState } from 'react';
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MEMBERSHIP_PLANS, FAQS, BRAND_CONFIG } from '../data/siteData';
import { CardTilt } from '../components/animations/CardTilt';
import { FloatingGeometry3D } from '../components/3d/FloatingGeometry3D';
import { TextReveal } from '../components/animations/TextReveal';

interface MembershipPageProps {
  onOpenTourModal: (spaceName?: string) => void;
}

export function MembershipPage({ onOpenTourModal }: MembershipPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const comparisonMatrix = [
    {
      feature: "Workspace Access",
      hotDesk: "Any open seat in common floors",
      dedicatedDesk: "Permanent assigned oak desk",
      privateOffice: "Enclosed lockable private suite"
    },
    {
      feature: "Access Hours",
      hotDesk: "Mon–Fri (7 AM – 9 PM)",
      dedicatedDesk: "24/7 Keyless digital access",
      privateOffice: "24/7 Keyless digital access"
    },
    {
      feature: "Monthly Meeting Credits",
      hotDesk: "Pay-as-you-go (20% off)",
      dedicatedDesk: "8 Hours / month included",
      privateOffice: "20 Hours / month included"
    },
    {
      feature: "Business Address & Mail",
      hotDesk: "Optional add-on",
      dedicatedDesk: "Included",
      privateOffice: "Included + Directory Logo"
    },
    {
      feature: "Fiber Connectivity",
      hotDesk: "1 Gbps redundant Wi-Fi",
      dedicatedDesk: "1 Gbps Wi-Fi + hardwire ports",
      privateOffice: "Dedicated VLAN & isolated SSID"
    },
    {
      feature: "Printing & Copying",
      hotDesk: "Pay-per-page cloud print",
      dedicatedDesk: "200 B&W / 50 Color pages",
      privateOffice: "500 B&W / 150 Color pages"
    },
    {
      feature: "Guest Hosting",
      hotDesk: "2 hrs/day in lounge",
      dedicatedDesk: "Up to 2 guests in meeting rooms",
      privateOffice: "Full reception concierge hosting"
    },
    {
      feature: "Coffee & Beverage Bar",
      hotDesk: "Unlimited artisan espresso & tea",
      dedicatedDesk: "Unlimited artisan espresso & tea",
      privateOffice: "Unlimited + in-suite beverage option"
    },
    {
      feature: "Commitment Term",
      hotDesk: "Flexible month-to-month",
      dedicatedDesk: "Monthly or quarterly",
      privateOffice: "Flexible 3, 6, or 12 months"
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Editorial Header */}
      <section className="bg-[#172A45] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 opacity-30 pointer-events-none hidden lg:block">
          <FloatingGeometry3D variant="golden" className="w-full h-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-4">
              Membership Architecture
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-normal tracking-tight text-white leading-tight mb-6">
              <TextReveal text="Choose How You Work." delay={0.1} />
            </h1>
            <p className="text-lg text-neutral-300 font-light leading-relaxed">
              Transparent, flexible plans tailored to independent creators, growing startups, and established enterprises. No hidden fees or predatory long-term lock-ins.
            </p>
          </motion.div>
        </div>
      </section>

      {/* THREE MEMBERSHIP CARDS */}
      <section className="py-20 lg:py-28 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                    className={`bg-white rounded-sm border flex flex-col justify-between transition-all duration-300 relative p-8 sm:p-10 h-full shadow-sm hover:shadow-2xl ${
                      plan.popular
                        ? 'border-[#B28B61] ring-2 ring-[#B28B61]/80'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#B28B61] text-white text-[11px] font-semibold tracking-widest uppercase rounded-xs shadow-xs">
                        Most Popular Choice
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-2xl font-display text-[#172A45]">
                          {plan.name}
                        </h3>
                      </div>

                      <p className="text-xs text-[#B28B61] uppercase tracking-wider font-semibold mb-3">
                        {plan.tagline}
                      </p>

                      <p className="text-xs text-neutral-600 mb-6 leading-relaxed">
                        {plan.description}
                      </p>

                      {/* Pricing Placeholder Box */}
                      <div className="p-4 rounded-sm bg-[#F7F3EE] border border-neutral-200/80 mb-6">
                        <div className="text-[11px] uppercase tracking-wider text-neutral-500 font-medium">
                          Pricing Placeholder
                        </div>
                        <div className="text-2xl font-display font-bold text-[#172A45] mt-0.5">
                          {plan.pricingPlaceholder}
                        </div>
                        <div className="text-xs text-neutral-500 mt-1">
                          {plan.period} · Custom team sizes available
                        </div>
                      </div>

                      {/* Ideal For */}
                      <div className="text-xs text-neutral-500 mb-6 pb-6 border-b border-neutral-100">
                        <strong className="text-[#172A45]">Best For:</strong> {plan.idealFor}
                      </div>

                      {/* Key Benefits */}
                      <div className="space-y-3 mb-8">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#172A45] block">
                          Key Plan Benefits:
                        </span>
                        {plan.features.map((feat, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-600">
                            <Check className="w-4 h-4 text-[#B28B61] shrink-0 mt-0.5" />
                            <span className="leading-snug">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="space-y-3 pt-6 border-t border-neutral-100">
                      <button
                        onClick={() => onOpenTourModal(plan.name)}
                        className="w-full py-3.5 px-6 bg-[#172A45] hover:bg-[#122035] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-all shadow-xs hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <span>Enquire / Book Now</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#B28B61]" />
                      </button>
                      <p className="text-[11px] text-neutral-400 text-center">
                        Complimentary day pass included with all tours
                      </p>
                    </div>
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON SECTION */}
      <section className="py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
              Side-By-Side Comparison
            </span>
            <h2 className="text-3xl sm:text-4xl font-display text-[#172A45]">
              Detailed Feature Matrix
            </h2>
            <p className="mt-4 text-neutral-600 text-sm sm:text-base leading-relaxed">
              Compare inclusions, amenities, and technical capabilities across all three membership tiers.
            </p>
          </motion.div>

          <div className="overflow-x-auto border border-neutral-200 rounded-sm shadow-xs">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#172A45] text-white">
                  <th className="py-4 px-6 font-display font-medium text-sm tracking-wide">Features & Privileges</th>
                  <th className="py-4 px-6 font-display font-medium text-sm tracking-wide text-neutral-200">Hot Desk</th>
                  <th className="py-4 px-6 font-display font-medium text-sm tracking-wide text-[#B28B61]">Dedicated Desk</th>
                  <th className="py-4 px-6 font-display font-medium text-sm tracking-wide text-white">Private Office</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {comparisonMatrix.map((row, i) => (
                  <tr key={i} className="hover:bg-neutral-50/80 transition-colors">
                    <td className="py-4 px-6 font-medium text-[#172A45] bg-[#F7F3EE]/50 whitespace-nowrap">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-neutral-600">
                      {row.hotDesk}
                    </td>
                    <td className="py-4 px-6 text-[#172A45] font-medium bg-[#B28B61]/5">
                      {row.dedicatedDesk}
                    </td>
                    <td className="py-4 px-6 text-[#172A45] font-semibold">
                      {row.privateOffice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <section className="py-24 bg-[#F7F3EE]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-display text-[#172A45]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-neutral-600 text-sm leading-relaxed">
              Everything you need to know about joining The Open Theory, guest policies, terms, and day passes.
            </p>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-sm border border-neutral-200/90 overflow-hidden shadow-xs transition-all"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50/50 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-display font-medium text-[#172A45]">
                      {faq.question}
                    </span>
                    <span className="text-[#B28B61] shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Need help footer */}
          <div className="mt-12 text-center p-6 bg-white rounded-sm border border-neutral-200 text-xs text-neutral-600">
            Have a question not listed here?{' '}
            <a href={`tel:${BRAND_CONFIG.phone}`} className="text-[#172A45] font-semibold underline hover:text-[#B28B61]">
              Call our team at {BRAND_CONFIG.phone}
            </a>{' '}
            or message concierge on WhatsApp anytime.
          </div>
        </div>
      </section>
    </div>
  );
}

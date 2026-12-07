import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Lightbulb,
  Target,
  Layers,
  HeartHandshake
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONFIG, IMAGES } from '../data/siteData';
import { FloatingGeometry3D } from '../components/3d/FloatingGeometry3D';
import { CardTilt } from '../components/animations/CardTilt';
import { TextReveal } from '../components/animations/TextReveal';

interface AboutPageProps {
  onOpenTourModal: () => void;
}

export function AboutPage({ onOpenTourModal }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Editorial Header Banner */}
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
              Our Genesis & Vision
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-normal tracking-tight text-white leading-tight mb-6">
              <TextReveal text="A Different Way to Work." delay={0.1} />
            </h1>
            <p className="text-lg text-neutral-300 font-light leading-relaxed">
              We rejected the premise that professional spaces must be either soulless grey office cubicles or loud, chaotic coffee houses. There is a third way: an architectural sanctuary for deep intellect.
            </p>
          </motion.div>
        </div>

        {/* Minimalist Oak Accent Line */}
        <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#B28B61] via-[#172A45] to-[#B28B61]" />
      </section>

      {/* Brand Story & Philosophy */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block">
                Brand Story & Philosophy
              </span>
              <h2 className="text-3xl sm:text-4xl font-display text-[#172A45] leading-tight">
                Crafted to honor the human mind.
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                The Open Theory began with a simple architectural thesis: modern knowledge workers are cognitive athletes. If an elite runner requires bespoke shoes and tailored tracks, an architect, engineer, or writer requires an environment deliberately calibrated for neurological ease.
              </p>
              <p className="text-neutral-600 text-sm leading-relaxed">
                We chose <strong>white oak</strong> for its grounding, biophilic warmth. We introduced <strong>deep navy</strong> to induce mental stillness and visual depth. We eliminated distracting open-office cacophony through double-walled acoustic engineering and designated quiet floors.
              </p>
              <div className="pt-2">
                <blockquote className="border-l-2 border-[#B28B61] pl-4 italic font-display text-base text-[#172A45]">
                  “We do not just rent square footage. We cultivate the mental clarity required to solve difficult problems.”
                </blockquote>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-6"
            >
              <CardTilt maxTilt={5}>
                <div className="relative rounded-sm overflow-hidden shadow-xl border border-neutral-200 group">
                  <img
                    src={IMAGES.loungeCafe}
                    alt="Atmospheric hospitality lounge at The Open Theory"
                    className="w-full h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-sm shadow-md text-xs text-[#172A45] border border-neutral-200 max-w-xs">
                    <span className="font-semibold block text-[#B28B61]">Fortune 80, Udaipur</span>
                    Bespoke oak millwork & hospitality lounge designed for creative pause.
                  </div>
                </div>
              </CardTilt>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Inspired The Open Theory */}
      <section className="py-24 bg-[#F7F3EE] border-y border-neutral-200/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mb-16"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
              The Genesis
            </span>
            <h2 className="text-3xl sm:text-4xl font-display text-[#172A45]">
              What Inspired The Open Theory
            </h2>
            <p className="text-neutral-600 text-base mt-4 leading-relaxed">
              In an era dominated by remote tools and fragmented home setups, something vital was lost: the ritual of arriving at a destination dedicated entirely to craft.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <CardTilt className="h-full">
                <div className="bg-white p-8 rounded-sm border border-neutral-200 shadow-xs hover:border-[#B28B61] transition-all space-y-4 h-full">
                  <div className="w-10 h-10 rounded-sm bg-[#172A45] text-[#B28B61] flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-display text-[#172A45]">The Spatial Void</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    We observed high-performing individuals toggling between isolated home desks and crowded, loud coffee shops with erratic Wi-Fi. Neither offered true sanctuary.
                  </p>
                </div>
              </CardTilt>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <CardTilt className="h-full">
                <div className="bg-white p-8 rounded-sm border border-neutral-200 shadow-xs hover:border-[#B28B61] transition-all space-y-4 h-full">
                  <div className="w-10 h-10 rounded-sm bg-[#172A45] text-[#B28B61] flex items-center justify-center">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-display text-[#172A45]">Material Integrity</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Too many co-working spaces relied on cheap laminates, disposable plastic decor, and temporary builds. We invested in architectural permanence—solid wood, fluted glass, and enduring craftsmanship.
                  </p>
                </div>
              </CardTilt>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <CardTilt className="h-full">
                <div className="bg-white p-8 rounded-sm border border-neutral-200 shadow-xs hover:border-[#B28B61] transition-all space-y-4 h-full">
                  <div className="w-10 h-10 rounded-sm bg-[#172A45] text-[#B28B61] flex items-center justify-center">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-display text-[#172A45]">High-Touch Hospitality</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Work shouldn't feel bureaucratic. We infused our community with boutique hotel hospitality: warm greetings, pristine environments, and genuine attentiveness.
                  </p>
                </div>
              </CardTilt>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="p-10 rounded-sm bg-[#172A45] text-white space-y-4 relative overflow-hidden shadow-xl"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-[#B28B61] font-semibold flex items-center gap-2">
                <Target className="w-4 h-4" />
                <span>Our Mission</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display text-white">
                To provide the ultimate spatial foundation for thinkers and builders.
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Our mission is to eliminate every physical and digital friction point between an ambitious idea and its execution, providing exceptional infrastructure, architectural poise, and a culture of mutual respect.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="p-10 rounded-sm bg-[#F7F3EE] text-[#172A45] border border-neutral-200/90 space-y-4 shadow-sm"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-[#B28B61] font-semibold flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                <span>Our Vision</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display text-[#172A45]">
                Redefining the relationship between space, mind, and productivity.
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                We envision a global network of architectural sanctuaries where creative enterprises, independent technologists, and thought leaders thrive together without sacrificing autonomy or peace of mind.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Flexible Workspaces Matter */}
      <section className="py-24 bg-[#F7F3EE] border-t border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <CardTilt maxTilt={4}>
                <img
                  src={IMAGES.openDesk}
                  alt="Open collaborative desk floor at The Open Theory"
                  className="rounded-sm shadow-xl w-full h-[460px] object-cover border border-neutral-200"
                  referrerPolicy="no-referrer"
                />
              </CardTilt>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6 order-1 lg:order-2 space-y-6"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block">
                The Modern Paradigm
              </span>
              <h2 className="text-3xl sm:text-4xl font-display text-[#172A45] leading-tight">
                Why Flexible Workspaces Matter Now More Than Ever
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                Traditional 10-year commercial leases were built for an industrial era that moved slowly. Modern companies pivot in weeks, scale in months, and need spatial agility that keeps pace with their velocity.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#172A45] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#172A45]">Zero Capital Expenditure</h4>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      No $500k interior fit-out costs, furniture leases, or IT procurement headaches. Walk in on day one to world-class facilities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#172A45] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#172A45]">Fluid Scaling Without Penalty</h4>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      Begin with two dedicated desks; seamlessly expand into a 15-person private suite as your funding rounds or team grows.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#172A45] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#172A45]">Talent Attraction Magnet</h4>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      Top performers refuse mediocre offices. The Open Theory serves as an immediate credibility and retention asset for your brand.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section: Built for Thinkers, Made for Doers */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-[#B28B61] font-semibold block mb-2">
              Our Core Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-normal text-[#172A45]">
              Built for Thinkers, Made for Doers.
            </h2>
            <p className="mt-4 text-neutral-600 text-sm sm:text-base leading-relaxed">
              We balance contemplative solitude with rigorous execution. Here is how our environment is structured for the dual phases of creative work.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { phase: "Phase I", title: "The Solitude Chamber", desc: "Silent reading zones with non-reflective oak desks and filtered ambient light for writing, code architecture, and high-stakes synthesis." },
              { phase: "Phase II", title: "The Socratic Commons", desc: "Banquette lounges and artisanal coffee bar curated for debate, team alignment, and spontaneous cross-disciplinary discoveries." },
              { phase: "Phase III", title: "The Boardroom Forum", desc: "Acoustically isolated conference suites with 4K displays and boardroom tables crafted to command client and investor respect." },
              { phase: "Phase IV", title: "The Creative Amphitheater", desc: "Tiered seating with professional audio engineering for launching new products, hosting design salons, and keynoting ideas." }
            ].map((p, idx) => (
              <motion.div
                key={p.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <CardTilt className="h-full">
                  <div className="p-6 rounded-sm bg-[#F7F3EE] border border-neutral-200 hover:border-[#B28B61] transition-all space-y-3 h-full shadow-xs hover:shadow-md">
                    <span className="text-xs font-display text-[#B28B61] font-bold">{p.phase}</span>
                    <h3 className="text-lg font-display text-[#172A45]">{p.title}</h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </CardTilt>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA Block */}
          <div className="mt-16 p-10 rounded-sm bg-[#172A45] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
            <div>
              <h3 className="text-2xl font-display text-white">Experience our culture firsthand</h3>
              <p className="text-xs text-neutral-300 mt-1 max-w-xl">
                Come for a private morning walkthrough. Have an espresso with our community team and see how we work.
              </p>
            </div>
            <button
              onClick={onOpenTourModal}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B28B61] hover:bg-[#8E6A44] text-white text-xs font-semibold tracking-wider uppercase rounded-sm transition-all hover:scale-105 active:scale-95 cursor-pointer shrink-0"
            >
              <span>Schedule a Tour</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

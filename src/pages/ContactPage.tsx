import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  MessageCircle, 
  ExternalLink,
  Code2
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONFIG } from '../data/siteData';
import { CardTilt } from '../components/animations/CardTilt';
import { FloatingGeometry3D } from '../components/3d/FloatingGeometry3D';
import { TextReveal } from '../components/animations/TextReveal';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Dedicated Desk',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'endpoint_missing' | 'error'>('idle');
  const [allowSimulation, setAllowSimulation] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = 'Please provide your name.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email format (e.g., name@domain.com).';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide your phone number.';
    } else if (formData.phone.replace(/\D/g, '').length < 7) {
      errs.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please include a brief message or requirements.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    const endpoint = BRAND_CONFIG.formspreeEndpoint?.trim();

    // Check if real endpoint is configured
    if (!endpoint && !allowSimulation) {
      setIsSubmitting(false);
      setSubmitStatus('endpoint_missing');
      return;
    }

    if (endpoint) {
      try {
        const isGoogleScript = endpoint.includes('script.google.com');

        const response = await fetch(endpoint, {
          method: 'POST',
          mode: isGoogleScript ? 'no-cors' : 'cors',
          headers: isGoogleScript
            ? { 'Content-Type': 'text/plain;charset=utf-8' }
            : {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
              },
          body: JSON.stringify({
            formType: 'Contact Inquiry',
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            interestedIn: formData.interest,
            message: formData.message,
            submittedAt: new Date().toISOString()
          })
        });

        if (isGoogleScript || response.ok) {
          setSubmitStatus('success');
          setFormData({ name: '', email: '', phone: '', interest: 'Dedicated Desk', message: '' });
        } else {
          setSubmitStatus('error');
        }
      } catch (err) {
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    } else if (allowSimulation) {
      // Simulation mode explicitly requested by user in UI
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', interest: 'Dedicated Desk', message: '' });
      }, 600);
    }
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(BRAND_CONFIG.whatsappDefaultMessage)}`;

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Editorial Header */}
      <section className="bg-[#172A45] text-white py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-10 w-96 h-96 opacity-25 pointer-events-none hidden lg:block">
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
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-normal tracking-tight text-white leading-tight mb-6">
              <TextReveal text="Let’s Find Your Space." delay={0.1} />
            </h1>
            <p className="text-lg text-neutral-300 font-light leading-relaxed">
              Whether you are an independent creator searching for a permanent oak desk or an executive team configuring a bespoke suite, our concierge team is ready to guide you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Grid: Form + Contact Info */}
      <section className="py-20 lg:py-28 bg-[#F7F3EE]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Col: Contact Form */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-sm border border-neutral-200/90 shadow-sm"
            >
              <div className="mb-8">
                <span className="text-xs uppercase tracking-[0.2em] text-[#B28B61] font-semibold block mb-1">
                  Enquiry Form
                </span>
                <h2 className="text-2xl sm:text-3xl font-display text-[#172A45]">
                  Send an Inquiry
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  We reply within 4 business hours with custom floor availability and private tour openings.
                </p>
              </div>

              {/* Status Alert Messages */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-5 rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3 animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold">Thank you for reaching out!</h4>
                    <p className="text-xs text-emerald-800 mt-1">
                      Your enquiry has been received and logged to our system. Our concierge team has been notified and will contact you via email and phone shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'endpoint_missing' && (
                <div className="mb-6 p-5 rounded-sm bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3 animate-in fade-in">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-2">
                    <h4 className="text-sm font-semibold text-amber-900">Form Backend Not Yet Configured</h4>
                    <p className="text-amber-800 leading-relaxed">
                      Per requirements, this form strictly avoids pretending to submit without a connected endpoint.
                    </p>
                    <div className="p-3 bg-white/80 rounded border border-amber-200 font-mono text-[11px] text-amber-950">
                      Edit <code>src/data/siteData.ts</code> &rarr; set <code>BRAND_CONFIG.formspreeEndpoint</code> to your Google Apps Script or Formspree URL.
                    </div>
                    <div className="pt-1 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setAllowSimulation(true);
                          setSubmitStatus('idle');
                        }}
                        className="px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-white rounded-xs text-[11px] font-semibold cursor-pointer"
                      >
                        Enable UI Simulation Mode to Test
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 rounded-sm bg-red-50 border border-red-200 text-red-900 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong>Submission Failed:</strong> Could not reach the configured endpoint. Please verify your connection or contact our team directly at {BRAND_CONFIG.email}.
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Maya Lin"
                    className={`w-full px-4 py-3 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                      errors.name ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="maya@studio.com"
                      className={`w-full px-4 py-3 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                        errors.email ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                        errors.phone ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Interested In Dropdown */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Interested In *
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-4 py-3 text-sm border border-neutral-300 rounded-sm bg-white focus:outline-hidden focus:ring-1 focus:ring-[#B28B61]"
                  >
                    <option value="Private Office">Private Office (1–20+ person suites)</option>
                    <option value="Dedicated Desk">Dedicated Desk (Reserved permanent workstation)</option>
                    <option value="Hot Desk">Hot Desk (Flexible floor access)</option>
                    <option value="Meeting Rooms">Meeting Rooms (Conference & boardroom hire)</option>
                    <option value="Collaborative Lounges">Collaborative Lounges & Day Passes</option>
                    <option value="Creative / Event Spaces">Creative / Event Space Amphitheater</option>
                    <option value="General Inquiry">General Partnership / Press / Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Message or Workspace Requirements *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your team size, expected move-in date, or specific technical/acoustic requirements..."
                    className={`w-full px-4 py-3 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                      errors.message ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                {/* Formspree endpoint integration hint */}
                <div className="p-3 bg-neutral-50 rounded-sm border border-neutral-200 text-[11px] text-neutral-500 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-[#B28B61]" />
                    <span>Backend Status: {BRAND_CONFIG.formspreeEndpoint ? 'Connected (Google Sheets Webhook)' : (allowSimulation ? 'Simulation Mode Active' : 'Unconfigured Endpoint')}</span>
                  </div>
                  {!BRAND_CONFIG.formspreeEndpoint && (
                    <button
                      type="button"
                      onClick={() => setAllowSimulation(!allowSimulation)}
                      className="text-[#172A45] underline font-medium hover:text-[#B28B61] cursor-pointer"
                    >
                      {allowSimulation ? 'Disable Simulation' : 'Enable Test Mode'}
                    </button>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-8 bg-[#172A45] hover:bg-[#122035] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-all shadow-md hover:shadow-xl hover:scale-[1.01] active:scale-95 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  <Send className="w-4 h-4 text-[#B28B61]" />
                  <span>{isSubmitting ? 'Transmitting Inquiry...' : 'Send Inquiry to Concierge'}</span>
                </button>
              </form>
            </motion.div>

            {/* Right Col: Details, WhatsApp Card, Map Embed */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Contact Information Card with CardTilt */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <CardTilt maxTilt={4}>
                  <div className="bg-white p-8 rounded-sm border border-neutral-200 shadow-xs space-y-6">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#B28B61] font-semibold block">
                      Direct Contact
                    </span>

                    <div className="space-y-4 text-xs text-neutral-600">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#B28B61] shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-sm text-[#172A45] font-semibold mb-0.5">Location Address</strong>
                          <span className="leading-relaxed">{BRAND_CONFIG.address}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone className="w-4 h-4 text-[#B28B61] shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-sm text-[#172A45] font-semibold mb-0.5">Concierge Phone</strong>
                          <a href={`tel:${BRAND_CONFIG.phone}`} className="text-[#172A45] font-medium hover:text-[#B28B61] transition-colors">
                            {BRAND_CONFIG.phoneDisplay} ({BRAND_CONFIG.phone})
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Mail className="w-4 h-4 text-[#B28B61] shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-sm text-[#172A45] font-semibold mb-0.5">General Inquiries & Tours</strong>
                          <a href={`mailto:${BRAND_CONFIG.email}`} className="text-[#172A45] hover:text-[#B28B61] transition-colors break-all">
                            {BRAND_CONFIG.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="w-4 h-4 text-[#B28B61] shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-sm text-[#172A45] font-semibold mb-0.5">Reception Hours</strong>
                          <span className="leading-relaxed">{BRAND_CONFIG.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardTilt>
              </motion.div>

              {/* WhatsApp & Instagram Card */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <CardTilt maxTilt={4}>
                  <div className="bg-[#172A45] text-white p-8 rounded-sm shadow-xl space-y-4 border border-neutral-700">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white">
                        <MessageCircle className="w-5 h-5 fill-white stroke-none" />
                      </div>
                      <div>
                        <h3 className="text-base font-display text-white">Chat on WhatsApp</h3>
                        <p className="text-xs text-neutral-300">Direct assistance: {BRAND_CONFIG.phoneDisplay}</p>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      Have a quick question about seat availability, custom team cabins, or same-day tour walk-ins? Message our concierge on WhatsApp.
                    </p>
                    <div className="pt-1 flex flex-col sm:flex-row gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold tracking-wider uppercase rounded-sm transition-all hover:scale-105 active:scale-95 shadow-sm"
                      >
                        <span>Message WhatsApp</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={BRAND_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white/10 hover:bg-[#B28B61] text-white text-xs font-semibold tracking-wider uppercase rounded-sm transition-all border border-white/20 hover:scale-105 active:scale-95"
                      >
                        <span>Instagram</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </CardTilt>
              </motion.div>

              {/* Google Maps Embed Location */}
              <motion.div 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white p-6 rounded-sm border border-neutral-200 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#172A45]">Interactive Map Location</span>
                  <a
                    href="https://maps.google.com/?q=fortune+80+university+road+near+navratan+complex+ayad+pahada+udaipur+rajasthan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#B28B61] hover:underline flex items-center gap-1 font-medium"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Styled Embed Map Frame */}
                <div className="relative w-full h-56 rounded-sm overflow-hidden border border-neutral-200 bg-[#E8E6E1]">
                  <iframe
                    title="The Open Theory Udaipur Location Map"
                    src="https://maps.google.com/maps?q=fortune%2080%20university%20road%20near%20navratan%20complex%20ayad%20pahada%20udaipur%20rajasthan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0 filter contrast-105 opacity-95 hover:filter-none hover:opacity-100 transition-all duration-300"
                    loading="lazy"
                  />
                  {/* Subtle map overlay badge */}
                  <div className="absolute bottom-2 left-2 bg-[#172A45]/90 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded-xs pointer-events-none flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#B28B61]" />
                    <span>Fortune 80, University Rd · Udaipur (Rajasthan)</span>
                  </div>
                </div>
              </motion.div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

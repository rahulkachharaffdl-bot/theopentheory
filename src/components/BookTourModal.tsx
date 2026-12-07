import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, Building, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_CONFIG, SPACES_DATA } from '../data/siteData';

interface BookTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSpace?: string;
}

export function BookTourModal({ isOpen, onClose, defaultSpace }: BookTourModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: '10:00 AM – 11:00 AM (Morning)',
    space: defaultSpace || 'Private Offices',
    teamSize: '1–3 people',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validation
  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please provide a valid email format (e.g. name@company.com).';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Please provide a contact phone number.';
    } else if (formData.phone.replace(/\D/g, '').length < 7) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!formData.date) {
      errs.date = 'Please pick a preferred tour date.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const endpoint = BRAND_CONFIG.formspreeEndpoint?.trim();

    if (endpoint) {
      try {
        const isGoogleScript = endpoint.includes('script.google.com');
        await fetch(endpoint, {
          method: 'POST',
          mode: isGoogleScript ? 'no-cors' : 'cors',
          headers: isGoogleScript
            ? { 'Content-Type': 'text/plain;charset=utf-8' }
            : {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
              },
          body: JSON.stringify({
            formType: 'Tour Booking',
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            date: formData.date,
            timeSlot: formData.timeSlot,
            space: formData.space,
            teamSize: formData.teamSize,
            notes: formData.notes,
            submittedAt: new Date().toISOString()
          })
        });
      } catch (err) {
        console.error('Failed to submit tour booking:', err);
      }
    }

    setIsSubmitting(false);
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      timeSlot: '10:00 AM – 11:00 AM (Morning)',
      space: 'Private Offices',
      teamSize: '1–3 people',
      notes: '',
    });
    setErrors({});
    onClose();
  };

  // Get tomorrow's date for date picker min
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDateStr = tomorrow.toISOString().split('T')[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#172A45]/80 backdrop-blur-sm"
          onClick={resetAndClose}
        >
          <motion.div 
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full max-w-xl bg-white rounded-sm shadow-2xl border border-neutral-200 overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Header Bar */}
        <div className="bg-[#172A45] text-white px-6 py-5 flex items-center justify-between border-b border-neutral-700">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B28B61] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Walkthrough</span>
            </div>
            <h3 className="text-xl font-display text-white mt-1">
              Schedule Your Private Tour
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-sm hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 bg-[#B28B61]/15 text-[#B28B61] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-display text-[#172A45]">
                Tour Reserved for {formData.name}
              </h4>
              <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                Thank you. We have scheduled your personalized walk-through for <strong>{formData.date}</strong> at <strong>{formData.timeSlot}</strong>.
              </p>
              
              <div className="bg-[#F7F3EE] p-4 rounded-sm border border-neutral-200/80 text-left text-xs space-y-2 mt-4">
                <div className="flex justify-between text-neutral-700">
                  <span className="font-semibold text-[#172A45]">Space Focus:</span>
                  <span>{formData.space}</span>
                </div>
                <div className="flex justify-between text-neutral-700">
                  <span className="font-semibold text-[#172A45]">Host Concierge:</span>
                  <span>Front Desk, 7th Floor Reception</span>
                </div>
                <div className="flex justify-between text-neutral-700">
                  <span className="font-semibold text-[#172A45]">Address:</span>
                  <span className="text-right">5th Floor, Fortune 80, University Rd, Udaipur</span>
                </div>
                <div className="flex justify-between text-neutral-700">
                  <span className="font-semibold text-[#172A45]">Confirmation Sent To:</span>
                  <span>{formData.email}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#172A45] hover:bg-[#122035] text-white text-xs font-semibold tracking-wider uppercase rounded-sm transition-colors cursor-pointer"
                >
                  Done
                </button>
                <a
                  href={`tel:${BRAND_CONFIG.phone}`}
                  className="w-full sm:w-auto px-6 py-2.5 border border-neutral-300 text-neutral-700 hover:text-[#172A45] hover:border-neutral-400 text-xs font-medium tracking-wider uppercase rounded-sm transition-colors text-center"
                >
                  Need to Reschedule? Call Concierge
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-neutral-500 leading-relaxed">
                Tour our quiet zones, collaborative cafe, acoustic phone booths, and sample work environments. Includes a complimentary day pass.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jordan Hayes"
                    className={`w-full px-3.5 py-2.5 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                      errors.name ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jordan@company.com"
                    className={`w-full px-3.5 py-2.5 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                      errors.email ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className={`w-full px-3.5 py-2.5 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                      errors.phone ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>

                {/* Space Interest */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                    Interested Space
                  </label>
                  <select
                    value={formData.space}
                    onChange={(e) => setFormData({ ...formData, space: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm bg-white focus:outline-hidden focus:ring-1 focus:ring-[#B28B61]"
                  >
                    {SPACES_DATA.map((space) => (
                      <option key={space.id} value={space.name}>
                        {space.name}
                      </option>
                    ))}
                    <option value="General Tour / Not Sure">General Tour / Not Sure</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      min={minDateStr}
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-sm border rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61] ${
                        errors.date ? 'border-red-500 bg-red-50/20' : 'border-neutral-300'
                      }`}
                    />
                    <Calendar className="w-4 h-4 text-neutral-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                  {errors.date && <p className="text-xs text-red-600 mt-1">{errors.date}</p>}
                </div>

                {/* Preferred Time Window */}
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                    Preferred Time Window
                  </label>
                  <div className="relative">
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-sm bg-white focus:outline-hidden focus:ring-1 focus:ring-[#B28B61]"
                    >
                      <option value="9:30 AM – 10:30 AM (Morning)">9:30 AM – 10:30 AM (Morning)</option>
                      <option value="11:30 AM – 12:30 PM (Midday)">11:30 AM – 12:30 PM (Midday)</option>
                      <option value="2:00 PM – 3:00 PM (Afternoon)">2:00 PM – 3:00 PM (Afternoon)</option>
                      <option value="4:30 PM – 5:30 PM (Late Afternoon)">4:30 PM – 5:30 PM (Late Afternoon)</option>
                    </select>
                    <Clock className="w-4 h-4 text-neutral-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Team Size */}
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                  Estimated Team Size
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['Just me', '2–4', '5–10', '10+'].map((size) => (
                    <button
                      type="button"
                      key={size}
                      onClick={() => setFormData({ ...formData, teamSize: size })}
                      className={`py-2 px-3 text-xs rounded-sm border transition-colors cursor-pointer text-center ${
                        formData.teamSize === size
                          ? 'border-[#B28B61] bg-[#B28B61]/10 text-[#172A45] font-semibold'
                          : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-neutral-700 mb-1">
                  Specific Requirements or Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Need dedicated monitors, sound isolation for phone calls, or move-in timeline."
                  className="w-full px-3.5 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-hidden focus:ring-1 focus:ring-[#B28B61]"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 bg-[#172A45] hover:bg-[#122035] text-white text-xs font-semibold tracking-widest uppercase rounded-sm transition-all shadow-sm hover:shadow cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <Building className="w-4 h-4 text-[#B28B61]" />
                  <span>{isSubmitting ? 'Booking Tour...' : 'Confirm Tour Booking'}</span>
                </button>
                <p className="text-[11px] text-neutral-400 text-center mt-2">
                  No payment required · Free pass to work from the lounge after your tour
                </p>
              </div>
            </form>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

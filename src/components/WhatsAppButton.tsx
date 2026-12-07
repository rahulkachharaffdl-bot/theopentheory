import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';

export function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  // Encode message for WhatsApp Web / Mobile URI
  const encodedMessage = encodeURIComponent(BRAND_CONFIG.whatsappDefaultMessage);
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Subtle contextual tooltip on desktop */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-[#172A45] text-white text-xs px-3.5 py-2 rounded-sm shadow-xl border border-neutral-700 animate-in fade-in slide-in-from-right-2 duration-200">
          <span>Chat with us on WhatsApp</span>
          <button 
            type="button" 
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }} 
            className="text-neutral-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact The Open Theory on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-hidden focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      >
        <MessageCircle className="w-7 h-7 fill-white stroke-none" />
        
        {/* Subtle ripple / indicator ping */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#B28B61] border-2 border-white"></span>
        </span>
      </a>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_CONFIG } from '../../data/siteData';

interface BrandPreloaderProps {
  onComplete?: () => void;
}

export function BrandPreloader({ onComplete }: BrandPreloaderProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Only show preloader on first page visit in session
    const hasLoaded = sessionStorage.getItem('tot_preloaded');
    if (hasLoaded) {
      setShow(false);
      if (onComplete) onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem('tot_preloaded', 'true');
      if (onComplete) onComplete();
    }, 1600);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -30,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#172A45] text-white select-none pointer-events-auto"
        >
          {/* Subtle architectural ambient background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(178,139,97,0.18)_0%,transparent_70%)] pointer-events-none" />

          {/* Logo Monogram Container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6"
          >
            <div className="p-3 rounded-xs bg-[#172A45] border border-[#B28B61]/50 shadow-2xl relative">
              <motion.div 
                className="absolute inset-0 rounded-xs border border-[#B28B61]"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: [0, 0.8, 0.3], scale: [0.95, 1.05, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, repeatType: 'reverse' }}
              />
              <img
                src={BRAND_CONFIG.logo}
                alt={BRAND_CONFIG.name}
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-xs"
              />
            </div>
          </motion.div>

          {/* Brand Name Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-center"
          >
            <h1 className="font-display text-xl sm:text-2xl font-bold tracking-[0.25em] text-white uppercase mb-2">
              {BRAND_CONFIG.name}
            </h1>
            <div className="flex items-center justify-center gap-2 text-xs font-display italic tracking-[0.2em] text-[#B28B61] uppercase">
              <span>work.</span>
              <span>·</span>
              <span>Create.</span>
              <span>·</span>
              <span>Grow.</span>
            </div>
          </motion.div>

          {/* Elegant Loading Line */}
          <div className="w-36 h-[1.5px] bg-white/10 rounded-full mt-8 overflow-hidden relative">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#B28B61] to-[#E3C8A8] rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


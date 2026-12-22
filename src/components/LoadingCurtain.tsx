import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BUSINESS_INFO } from '../data/business';

export const LoadingCurtain: React.FC = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-curtain"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080706] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <div className="rounded-lg bg-[#F5EFE6] p-2.5 shadow-[0_0_40px_rgba(212,175,55,0.2)] ring-1 ring-[#D4AF37]/50">
              <img
                src={BUSINESS_INFO.logoPath}
                alt={BUSINESS_INFO.name}
                className="h-16 w-16 object-contain sm:h-20 sm:w-20"
              />
            </div>
            <p className="mt-5 font-display text-2xl tracking-[0.18em] text-[#F5EFE6] uppercase sm:text-3xl">
              DAMAK
            </p>
            <p className="mt-1 text-[11px] tracking-[0.35em] text-[#D4AF37] uppercase">
              UV Print &amp; Wood Solutions
            </p>
            <div className="mt-6 h-[1px] w-44 overflow-hidden bg-[#2A1F18]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

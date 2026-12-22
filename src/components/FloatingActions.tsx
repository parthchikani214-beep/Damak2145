import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/business';

export const FloatingActions: React.FC = () => {
  return (
    <div className="fixed right-4 bottom-5 z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href={BUSINESS_INFO.phoneHref}
        aria-label="Call DAMAK UV PRINT & WOOD SOLUTIONS"
        className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#120D0A]/90 text-[#D4AF37] shadow-[0_10px_30px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080706]"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#D4AF37] to-[#A67C1E] text-[#080706] shadow-[0_10px_30px_rgba(212,175,55,0.35)] transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
};

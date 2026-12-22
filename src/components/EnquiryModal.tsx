import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../data/business';

interface EnquiryModalProps {
  isOpen: boolean;
  subject?: string;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  subject = '',
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(subject || 'UV Digital Printing');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (subject) setService(subject);
    setSubmitted(false);
  }, [subject, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello DAMAK UV PRINT & WOOD SOLUTIONS,`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Enquiry For: ${service}`,
      notes ? `Details: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#050403]/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-lg border border-[#D4AF37]/30 bg-[#120D0A] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.9)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry modal"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/25 text-[#C9BFB2] transition-colors hover:border-[#D4AF37] hover:text-[#F5EFE6]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-[11px] font-medium tracking-[0.25em] text-[#D4AF37] uppercase">
              Direct Consultation
            </span>
            <h3 className="mt-2 font-display text-3xl font-medium text-[#F5EFE6]">
              Request an Enquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#C9BFB2]">
              Send your requirement directly to our team via WhatsApp or call us immediately.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-lg border border-[#D4AF37]/30 bg-[#19120E] p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4AF37]" />
                <h4 className="mt-3 font-display text-2xl text-[#F5EFE6]">
                  Enquiry Prepared
                </h4>
                <p className="mt-2 text-sm text-[#C9BFB2]">
                  WhatsApp has been opened with your enquiry details. You can also call us directly
                  at{' '}
                  <a href={BUSINESS_INFO.phoneHref} className="text-[#D4AF37] underline">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-5 rounded-full border border-[#D4AF37]/40 px-6 py-2 text-xs font-medium tracking-widest text-[#F5EFE6] uppercase hover:bg-[#D4AF37]/15"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 094275 44103"
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Product / Reference
                  </label>
                  <input
                    type="text"
                    required
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                    Dimensions / Message (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share approximate door size, quantity, or preferred design..."
                    className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-2.5 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#080706] uppercase transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#19120E] px-5 py-3 text-xs font-medium tracking-wider text-[#F5EFE6] hover:border-[#D4AF37]"
                  >
                    <Phone className="h-4 w-4 text-[#D4AF37]" />
                    <span>Call Direct</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

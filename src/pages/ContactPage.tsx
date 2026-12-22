import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, ArrowUpRight, CheckCircle2, Send } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, getWhatsAppUrl } from '../data/business';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: SERVICES[0].title,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const compiled = [
      `Hello DAMAK UV PRINT & WOOD SOLUTIONS,`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Interested In: ${formData.interest}`,
      formData.message ? `Message: ${formData.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(getWhatsAppUrl(compiled), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#080706] pt-28 pb-24">
      <section className="relative border-b border-[#D4AF37]/15 pb-14">
        <div className="wood-grain-surface pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Contact & Location"
            title="Connect With DAMAK"
            description="Reach out for custom UV digital door printing, WPC & wooden doors, custom wooden frames, or wooden window manufacturing enquiries."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Business Info + Quick Actions + Map */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <TiltCard className="rounded-lg border border-[#D4AF37]/25 bg-[#120D0A] p-6 sm:p-8">
                <div className="flex items-center gap-4 border-b border-[#D4AF37]/15 pb-5">
                  <div className="rounded-md bg-[#F5EFE6] p-1.5 ring-1 ring-[#D4AF37]/50">
                    <img
                      src={BUSINESS_INFO.logoPath}
                      alt={BUSINESS_INFO.name}
                      className="h-12 w-12 object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#F5EFE6]">
                      {BUSINESS_INFO.name}
                    </h2>
                    <p className="text-xs tracking-widest text-[#D4AF37] uppercase">
                      {BUSINESS_INFO.groupName}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-5 text-sm text-[#C9BFB2]">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#F5EFE6] uppercase">
                        Address
                      </p>
                      <p className="mt-1 leading-relaxed">{BUSINESS_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#F5EFE6] uppercase">
                        Phone
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-1 inline-block text-base font-medium text-[#D4AF37] hover:underline"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B38922] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#080706] uppercase transition-transform hover:scale-[1.02]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#19120E] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#F5EFE6] uppercase transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D4AF37]" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#080706] px-5 py-3 text-xs font-medium tracking-[0.16em] text-[#C9BFB2] uppercase transition-colors hover:border-[#D4AF37] hover:text-[#F5EFE6]"
                >
                  <span>Open Google Maps Directions</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" />
                </a>
              </TiltCard>
            </Reveal>

            {/* Google Map Preview Card */}
            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-lg border border-[#D4AF37]/25 bg-[#120D0A]">
                <iframe
                  title="DAMAK UV PRINT & WOOD SOLUTIONS Location"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    BUSINESS_INFO.mapsEmbedQuery
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="h-64 w-full border-0 grayscale-[25%] contrast-[1.05] invert-[90%] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-lg border border-[#D4AF37]/25 bg-[#120D0A] p-6 sm:p-10">
                <span className="text-[11px] font-medium tracking-[0.25em] text-[#D4AF37] uppercase">
                  Project Enquiry
                </span>
                <h2 className="mt-2 font-display text-3xl font-medium text-[#F5EFE6] sm:text-4xl">
                  Send Us Your Requirement
                </h2>
                <p className="mt-2 text-sm text-[#C9BFB2]">
                  Complete the details below to open a pre-filled WhatsApp enquiry directly with
                  our team.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-lg border border-[#D4AF37]/30 bg-[#19120E] p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#D4AF37]" />
                    <h3 className="mt-4 font-display text-3xl text-[#F5EFE6]">
                      Thank You for Your Enquiry
                    </h3>
                    <p className="mt-2 text-sm text-[#C9BFB2]">
                      Your enquiry details have been prepared for WhatsApp. You can also call us
                      directly at{' '}
                      <a href={BUSINESS_INFO.phoneHref} className="text-[#D4AF37] underline">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-full border border-[#D4AF37]/40 px-6 py-2.5 text-xs font-medium tracking-widest text-[#F5EFE6] uppercase hover:bg-[#D4AF37]/15"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Your contact number"
                          className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                        Select Service / Product
                      </label>
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                        <option value="Digital Printing Catalogue Design">
                          Digital Printing Catalogue Design
                        </option>
                        <option value="Complete Home Doors & Frames Package">
                          Complete Home Doors &amp; Frames Package
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-medium tracking-wider text-[#C9BFB2] uppercase">
                        Project Details / Catalogue Code
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Mention catalogue design code (e.g. CL-737, DM-03), door dimensions, or frame/window requirements..."
                        className="w-full rounded-md border border-[#D4AF37]/25 bg-[#080706] px-4 py-3 text-sm text-[#F5EFE6] placeholder-[#8F8477] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C96D] to-[#B38922] px-8 py-4 text-xs font-semibold tracking-[0.2em] text-[#080706] uppercase shadow-[0_12px_32px_rgba(212,175,55,0.28)] transition-transform hover:scale-[1.01]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Submit Enquiry via WhatsApp</span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

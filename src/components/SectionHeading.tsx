import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => {
  const isCenter = align === 'center';
  return (
    <Reveal className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : ''}`}>
      <div className={`mb-4 flex items-center gap-3 ${isCenter ? 'justify-center' : ''}`}>
        <span className="h-[1px] w-8 bg-[#D4AF37]" />
        <span className="text-xs font-medium tracking-[0.28em] text-[#D4AF37] uppercase">
          {eyebrow}
        </span>
        {isCenter && <span className="h-[1px] w-8 bg-[#D4AF37]" />}
      </div>
      <h2 className="font-display text-4xl font-medium tracking-tight text-[#F5EFE6] sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#C9BFB2] sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
};

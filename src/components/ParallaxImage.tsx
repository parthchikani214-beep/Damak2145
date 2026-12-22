import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  intensity?: number;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  intensity = 45,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.07, 1.14]);

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden rounded-sm border border-[#D4AF37]/20 bg-[#120D0A] ${aspectClassName} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y, scale }}
        className="h-full w-full object-cover will-change-transform transition-filter duration-700 group-hover:brightness-110"
      />
      {/* Architectural inner gold bevel frame */}
      <div className="pointer-events-none absolute inset-3 rounded-xs border border-[#D4AF37]/20 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080706]/60 via-transparent to-transparent" />
    </div>
  );
};

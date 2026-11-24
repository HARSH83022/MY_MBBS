'use client';

import React from 'react';

export interface FrostedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'tint-gold' | 'tint-teal' | 'tint-purple' | 'tint-blue' | 'dark';
  glow?: boolean;
}

/**
 * FrostedCard
 * High-craft frosted glass container inspired by Cirrus / Apple iOS glassmorphism.
 * Implements backdrop-filter blur, translucent surfaces, specular rim reflections, and soft ambient depth.
 */
export function FrostedCard({
  children,
  className = '',
  variant = 'default',
  glow = false,
  ...props
}: FrostedCardProps) {
  const variantStyles: Record<string, string> = {
    default:
      'bg-white/70 dark:bg-slate-900/65 border-white/80 dark:border-white/10 shadow-[0_8px_32px_0_rgba(15,23,42,0.05)] dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.35)] text-navy dark:text-white',
    elevated:
      'bg-white/85 dark:bg-slate-900/80 border-white/90 dark:border-white/15 shadow-[0_16px_48px_0_rgba(15,23,42,0.08)] dark:shadow-[0_16px_48px_0_rgba(0,0,0,0.45)] text-navy dark:text-white',
    'tint-gold':
      'bg-gradient-to-br from-white/80 via-white/70 to-amber-50/30 dark:from-slate-900/75 dark:to-amber-950/20 border-white/80 dark:border-[#FDBA12]/20 shadow-[0_8px_32px_0_rgba(253,186,18,0.06)] text-navy dark:text-white',
    'tint-teal':
      'bg-gradient-to-br from-white/80 via-white/70 to-teal-50/30 dark:from-slate-900/75 dark:to-teal-950/20 border-white/80 dark:border-[#1BA9B5]/20 shadow-[0_8px_32px_0_rgba(27,169,181,0.06)] text-navy dark:text-white',
    'tint-purple':
      'bg-gradient-to-br from-white/80 via-white/70 to-purple-50/30 dark:from-slate-900/75 dark:to-purple-950/20 border-white/80 dark:border-[#9A1B8E]/20 shadow-[0_8px_32px_0_rgba(154,27,142,0.06)] text-navy dark:text-white',
    'tint-blue':
      'bg-gradient-to-br from-white/80 via-white/70 to-blue-50/30 dark:from-slate-900/75 dark:to-blue-950/20 border-white/80 dark:border-[#2D3A9E]/20 shadow-[0_8px_32px_0_rgba(45,58,158,0.06)] text-navy dark:text-white',
    dark:
      'bg-slate-950/85 dark:bg-black/85 text-white border-slate-800 dark:border-white/10 shadow-[0_16px_40px_0_rgba(0,0,0,0.5)]',
  };

  return (
    <div
      className={`group relative rounded-3xl backdrop-blur-2xl border transition-all duration-300 overflow-hidden ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {/* Specular Rim Light Gradient */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 dark:via-white/20 to-transparent pointer-events-none" />
      {/* Ambient Top Glow Wash */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none" />
      
      {/* Optional Brand Glow Accent */}
      {glow && (
        <div className="absolute -right-20 -top-20 w-48 h-48 rounded-full bg-primary/10 blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default FrostedCard;

import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface SmartImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  initials?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  variant?: 'scene' | 'portrait';
}

export function SmartImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  initials,
  fallbackTitle,
  fallbackSubtitle,
  variant = 'scene',
}: SmartImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'styled'>('primary');

  const activeSrc = stage === 'primary' ? src : stage === 'fallback' ? fallbackSrc : undefined;

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc) {
      setStage('fallback');
    } else {
      setStage('styled');
    }
  };

  if (stage === 'styled' || !activeSrc) {
    if (variant === 'portrait') {
      return (
        <div
          className={`relative flex flex-col items-center justify-center bg-[#006d77] text-[#ecf5f5] select-none overflow-hidden ${className}`}
          role="img"
          aria-label={alt}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, #11a99d 0%, transparent 55%), radial-gradient(circle at 80% 80%, #2D6A4F 0%, transparent 60%)',
            }}
          />
          <div className="relative z-10 flex flex-col items-center justify-center px-3 text-center">
            <span className="font-display font-semibold tracking-wide text-[#ecf5f5] text-xl leading-none">
              {initials || 'GS'}
            </span>
            {fallbackTitle && (
              <span className="mt-2 text-xs font-medium text-[#ecf5f5]/90 leading-snug">
                {fallbackTitle}
              </span>
            )}
            {fallbackSubtitle && (
              <span className="mt-0.5 text-[11px] text-[#a0d6d3] leading-snug">
                {fallbackSubtitle}
              </span>
            )}
          </div>
        </div>
      );
    }

    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#006d77] via-[#224F3C] to-[#122D21] text-[#ecf5f5] p-6 text-center overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="w-10 h-10 text-[#a0d6d3] mb-3 opacity-90" strokeWidth={1.5} />
        <p className="font-display text-lg font-medium leading-snug max-w-xs">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1.5 text-xs text-[#ecf5f5]/75">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={imgClassName}
        loading={variant === 'scene' ? 'eager' : 'lazy'}
      />
    </div>
  );
}

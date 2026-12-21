import { useState } from 'react';
import type { CulinaryArtVariant } from '../types';
import { CulinaryArtCard } from './CulinaryArtCard';

interface SafeImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackVariant: CulinaryArtVariant;
  fallbackSubtitle?: string;
  className?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  fallbackVariant,
  fallbackSubtitle,
  className = 'w-full h-full object-cover',
  eager = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (!src || hasError) {
    return (
      <CulinaryArtCard
        variant={fallbackVariant}
        title={fallbackTitle}
        subtitle={fallbackSubtitle}
        className="w-full h-full"
      />
    );
  }

  return (
    <div className="relative w-full h-full bg-[#26221D] overflow-hidden">
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-[#26221D] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

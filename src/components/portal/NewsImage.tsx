import React, { useEffect, useState } from 'react';
import { getFallbackImageForArticle, resolveArticleImageUrl } from '../../utils/editorialMedia';

interface NewsImageProps {
  src?: string;
  alt: string;
  category?: string;
  seed?: string;
  cacheKey?: string | number;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

const SportEditorialFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#103828] text-white">
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full object-cover opacity-35"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect x="0" y="0" width="640" height="360" fill="#0d2e21" />
      <rect x="44" y="34" width="552" height="292" fill="none" stroke="#a7f3d0" strokeWidth="2.5" />
      <line x1="320" y1="34" x2="320" y2="326" stroke="#a7f3d0" strokeWidth="2" />
      <circle cx="320" cy="180" r="54" fill="none" stroke="#a7f3d0" strokeWidth="2" />
      <circle cx="320" cy="180" r="4" fill="#a7f3d0" />
      <rect x="44" y="106" width="88" height="148" fill="none" stroke="#a7f3d0" strokeWidth="2" />
      <rect x="508" y="106" width="88" height="148" fill="none" stroke="#a7f3d0" strokeWidth="2" />
      <rect x="44" y="142" width="34" height="76" fill="none" stroke="#a7f3d0" strokeWidth="1.5" />
      <rect x="562" y="142" width="34" height="76" fill="none" stroke="#a7f3d0" strokeWidth="1.5" />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black/50 via-transparent to-black/20 px-4 text-center">
      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-300">
        The Wantiva
      </span>
      <span className="mt-1 font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-white">
        Sport
      </span>
    </div>
  </div>
);

export const NewsImage: React.FC<NewsImageProps> = ({
  src,
  alt,
  category,
  seed = 'the-wantiva',
  cacheKey,
  className = '',
  aspectClassName = 'aspect-video',
  priority = false,
}) => {
  const initialSrc = resolveArticleImageUrl(src, category, seed, cacheKey);
  const fallbackSrc = getFallbackImageForArticle(category, seed);

  const [currentSrc, setCurrentSrc] = useState<string>(initialSrc);
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>(
    initialSrc ? 'primary' : fallbackSrc ? 'fallback' : 'empty'
  );

  useEffect(() => {
    const resolved = resolveArticleImageUrl(src, category, seed, cacheKey);
    if (resolved) {
      setCurrentSrc(resolved);
      setStage('primary');
    } else if (fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setStage('fallback');
    } else {
      setCurrentSrc('');
      setStage('empty');
    }
  }, [src, category, seed, cacheKey, fallbackSrc]);

  const handleError = () => {
    if (stage === 'primary' && fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setStage('fallback');
    } else {
      setStage('empty');
    }
  };

  const isSport = (category || '').toLowerCase().includes('sport');

  return (
    <div
      className={`relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 ${aspectClassName} ${className}`}
    >
      {stage !== 'empty' && currentSrc ? (
        <img
          src={currentSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleError}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      ) : isSport ? (
        <SportEditorialFallback />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-200 dark:bg-neutral-800 px-6 text-center">
          <span className="font-editorial text-lg font-semibold tracking-tight text-neutral-700 dark:text-neutral-200">
            The Wantiva
          </span>
          <span className="mt-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
            {category || 'Editorial Desk'}
          </span>
        </div>
      )}
    </div>
  );
};

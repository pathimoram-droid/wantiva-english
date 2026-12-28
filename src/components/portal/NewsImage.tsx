import React, { useState, useEffect } from 'react';
import { getFallbackImageForArticle, resolveArticleImageUrl } from '../../utils/editorialMedia';

interface NewsImageProps {
  src?: string;
  alt: string;
  category?: string;
  seed?: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export const NewsImage: React.FC<NewsImageProps> = ({
  src,
  alt,
  category,
  seed = 'wantiva',
  className = '',
  aspectClassName = 'aspect-video',
  priority = false,
}) => {
  const initialSrc = resolveArticleImageUrl(src, category, seed);
  const fallbackSrc = getFallbackImageForArticle(category, seed);

  const [currentSrc, setCurrentSrc] = useState<string>(initialSrc);
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');

  useEffect(() => {
    setCurrentSrc(resolveArticleImageUrl(src, category, seed));
    setStage('primary');
  }, [src, category, seed]);

  const handleError = () => {
    if (stage === 'primary' && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setStage('fallback');
    } else {
      setStage('empty');
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-neutral-100 dark:bg-neutral-900 ${aspectClassName} ${className}`}
    >
      {stage !== 'empty' ? (
        <img
          src={currentSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleError}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-200 dark:bg-neutral-800 px-6 text-center">
          <span className="font-editorial text-lg font-semibold tracking-tight text-neutral-600 dark:text-neutral-300">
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

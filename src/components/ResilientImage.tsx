import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Mekong Grain',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-primary via-[#214f3c] to-[#0e3727] flex items-center justify-center`}
      >
        <div className="flex flex-col items-center gap-2 text-on-primary/50 px-4 text-center">
          <span className="material-symbols-outlined text-[40px]" aria-hidden="true">
            grass
          </span>
          <span className="font-label text-label-md uppercase tracking-wider">{fallbackTitle}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

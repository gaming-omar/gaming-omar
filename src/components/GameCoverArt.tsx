import { useEffect, useState } from 'react';
import { getSafeHttpUrl } from '../services/modsService';

interface GameCoverArtProps {
  title: string;
  genre?: string | null;
  imageUrl?: string | null;
  fallbackAccent?: 'blue' | 'red';
  aspectClass?: string;
  className?: string;
}

export function GameCoverArt({
  title,
  genre,
  imageUrl,
  fallbackAccent = 'blue',
  aspectClass = 'aspect-[4/3]',
  className = '',
}: GameCoverArtProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [imageUrl]);

  const resolvedUrl =
    imageUrl && imageUrl.startsWith('/')
      ? imageUrl
      : getSafeHttpUrl(imageUrl);

  if (resolvedUrl && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#121722] ${aspectClass} ${className}`}>
        <img
          src={resolvedUrl}
          alt={title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const primaryHex = fallbackAccent === 'blue' ? '#1769FF' : '#F12B3F';
  const secondaryHex = fallbackAccent === 'blue' ? '#F12B3F' : '#1769FF';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#0E131D] ${aspectClass} ${className}`}
      aria-label={title}
    >
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="400" height="300" fill="#0D111A" />
        <g opacity="0.18">
          <path d="M0 75H400M0 150H400M0 225H400" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M100 0V300M200 0V300M300 0V300" stroke="#FFFFFF" strokeWidth="1" />
        </g>
        <circle cx="200" cy="145" r="78" stroke={primaryHex} strokeWidth="2" strokeOpacity="0.45" />
        <circle cx="200" cy="145" r="52" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.16" />
        <path
          d="M168 145L200 113L232 145L200 177L168 145Z"
          fill="#121722"
          stroke={primaryHex}
          strokeWidth="2.5"
        />
        <circle cx="200" cy="145" r="10" fill={secondaryHex} />
        <rect x="32" y="246" width="56" height="4" rx="2" fill={primaryHex} />
        <rect x="96" y="246" width="24" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.25" />
      </svg>
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 text-xs text-[#9CA3AF]">
        <span className="truncate font-medium text-white/90">{title}</span>
        {genre && (
          <span className="shrink-0 uppercase tracking-wider text-[11px] text-[#9CA3AF]">
            {genre}
          </span>
        )}
      </div>
    </div>
  );
}

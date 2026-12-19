import React, { useState } from 'react';
import { TrainFront } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function MediaFrame({ src, alt, className = '', fallbackTitle }: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEEEE9] via-[#E5E7EB] to-[#DCE4EC] text-[#2F3E4E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <TrainFront className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#52575E]">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

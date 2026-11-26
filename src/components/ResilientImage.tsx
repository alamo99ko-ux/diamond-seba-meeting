import {useState} from 'react';
import {Plane} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({src, alt, className = ''}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200/80 to-slate-100 text-slate-500 p-6 text-center ${className}`}
      >
        <Plane className="w-8 h-8 mb-3 text-slate-400" strokeWidth={1.5} />
        <p className="text-xs font-medium text-slate-600 max-w-xs leading-relaxed">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

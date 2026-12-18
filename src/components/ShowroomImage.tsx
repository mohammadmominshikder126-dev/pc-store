import { useState } from 'react';
import { Cpu } from 'lucide-react';

interface ShowroomImageProps {
  src?: string;
  alt: string;
  visualType: 'photo' | 'schematic';
  sku?: string;
  className?: string;
}

export function ShowroomImage({ src, alt, visualType, sku, className = '' }: ShowroomImageProps) {
  const [failed, setFailed] = useState(false);

  if (visualType === 'schematic') {
    return (
      <div
        className={`relative w-full h-full bg-[#171A21] text-[#E6E8EC] flex items-center justify-center p-6 overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full max-w-[340px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Architectural grid */}
          <path d="M20 40H380M20 150H380M20 260H380M60 20V280M200 20V280M340 20V280" stroke="#262B36" strokeWidth="1" />
          {/* 4U Chassis outer elevation */}
          <rect x="44" y="68" width="312" height="164" rx="4" fill="#1E222B" stroke="#6E7687" strokeWidth="1.5" />
          {/* Rack ears */}
          <rect x="30" y="68" width="14" height="164" rx="2" fill="#2A303C" stroke="#6E7687" strokeWidth="1.2" />
          <rect x="356" y="68" width="14" height="164" rx="2" fill="#2A303C" stroke="#6E7687" strokeWidth="1.2" />
          <circle cx="37" cy="86" r="2.5" fill="#9CA3AF" />
          <circle cx="37" cy="214" r="2.5" fill="#9CA3AF" />
          <circle cx="363" cy="86" r="2.5" fill="#9CA3AF" />
          <circle cx="363" cy="214" r="2.5" fill="#9CA3AF" />

          {/* Hot-swap NVMe bays */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${62 + i * 44}, 88)`}>
              <rect width="36" height="124" rx="2" fill="#12151C" stroke="#4B5563" strokeWidth="1.2" />
              <line x1="6" y1="18" x2="30" y2="18" stroke="#374151" strokeWidth="2" />
              <line x1="6" y1="26" x2="30" y2="26" stroke="#374151" strokeWidth="2" />
              <line x1="6" y1="34" x2="30" y2="34" stroke="#374151" strokeWidth="2" />
              <rect x="8" y="96" width="20" height="14" rx="1" fill="#1D4ED8" fillOpacity="0.85" />
            </g>
          ))}

          {/* Acoustic Airflow Intake Array */}
          <rect x="244" y="88" width="96" height="124" rx="2" fill="#12151C" stroke="#4B5563" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <line
              key={row}
              x1="256"
              y1={104 + row * 18}
              x2="328"
              y2={104 + row * 18}
              stroke="#6B7280"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
          ))}

          {/* Dimension callouts */}
          <line x1="44" y1="48" x2="356" y2="48" stroke="#3B82F6" strokeWidth="1" />
          <line x1="44" y1="42" x2="44" y2="54" stroke="#3B82F6" strokeWidth="1" />
          <line x1="356" y1="42" x2="356" y2="54" stroke="#3B82F6" strokeWidth="1" />
          <text x="200" y="42" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="monospace">
            482 mm · 4U RACKMOUNT
          </text>
          {sku && (
            <text x="200" y="254" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="monospace">
              CAD ELEVATION · {sku}
            </text>
          )}
        </svg>
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#171A22] to-[#0E1015] flex flex-col items-center justify-center p-6 text-[#9BA3B0] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Cpu className="w-8 h-8 mb-2 text-white" strokeWidth={1.5} />
        <span className="text-xs font-mono text-center max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

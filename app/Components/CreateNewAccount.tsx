export function RuralBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-110   ">
      {/* Sun */}
      <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500" />

      {/* Fields - wavy lines */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full"
          viewBox="0 0 400 200"
          preserveAspectRatio="none"
          style={{ height: '200px' }}
        >
          {/* Multiple wavy field layers */}
          <path
            d="M0,100 Q100,80 200,100 T400,100 L400,200 L0,200 Z"
            fill="rgba(34, 197, 94, 0.3)"
          />
          <path
            d="M0,130 Q100,110 200,130 T400,130 L400,200 L0,200 Z"
            fill="rgba(34, 197, 94, 0.4)"
          />
          <path
            d="M0,160 Q100,140 200,160 T400,160 L400,200 L0,200 Z"
            fill="rgba(34, 197, 94, 0.5)"
          />
        </svg>
      </div>

      {/* Hut 1 */}
      <div className="absolute bottom-24 left-8">
        <svg width="60" height="60" viewBox="0 0 60 60">
          {/* Hut roof */}
          <path d="M30,10 L50,30 L10,30 Z" fill="rgba(217, 119, 6, 0.6)" />
          {/* Hut body */}
          <rect x="15" y="30" width="30" height="25" fill="rgba(180, 83, 9, 0.5)" />
          {/* Door */}
          <rect x="25" y="40" width="10" height="15" fill="rgba(120, 53, 15, 0.4)" />
        </svg>
      </div>

      {/* Hut 2 */}
      <div className="absolute bottom-32 right-12">
        <svg width="50" height="50" viewBox="0 0 50 50">
          {/* Hut roof */}
          <path d="M25,5 L45,25 L5,25 Z" fill="rgba(217, 119, 6, 0.6)" />
          {/* Hut body */}
          <rect x="10" y="25" width="30" height="20" fill="rgba(180, 83, 9, 0.5)" />
          {/* Window */}
          <rect x="18" y="32" width="8" height="8" fill="rgba(251, 191, 36, 0.4)" />
        </svg>
      </div>

      {/* Trees */}
      <div className="absolute top-1/3 left-12">
        <svg width="40" height="60" viewBox="0 0 40 60">
          {/* Tree trunk */}
          <rect x="16" y="35" width="8" height="25" fill="rgba(120, 53, 15, 0.4)" />
          {/* Tree foliage */}
          <circle cx="20" cy="25" r="15" fill="rgba(34, 197, 94, 0.4)" />
        </svg>
      </div>

      {/* Wheat/Grass stalks */}
      <div className="absolute bottom-20 right-1/4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute bg-yellow-600 rounded-t-full"
            style={{
              width: '2px',
              height: '30px',
              left: `${i * 6}px`,
              opacity: 0.3,
              transform: `rotate(${(i - 1) * 5}deg)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

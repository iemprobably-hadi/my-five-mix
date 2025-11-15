interface CassetteTapeProps {
  label?: string;
  theme?: string;
}

const getThemeGradient = (theme: string = "rainbow") => {
  const gradients: Record<string, string> = {
    rainbow: `
      <stop offset="0%" stopColor="#ff6b6b" />
      <stop offset="16%" stopColor="#ffd93d" />
      <stop offset="33%" stopColor="#6bcf7f" />
      <stop offset="50%" stopColor="#4d96ff" />
      <stop offset="66%" stopColor="#a78bfa" />
      <stop offset="83%" stopColor="#ff6bcd" />
      <stop offset="100%" stopColor="#ff6b6b" />
    `,
    sunset: `
      <stop offset="0%" stopColor="#ff6b6b" />
      <stop offset="33%" stopColor="#ff8c42" />
      <stop offset="66%" stopColor="#ffd93d" />
      <stop offset="100%" stopColor="#ff6b6b" />
    `,
    ocean: `
      <stop offset="0%" stopColor="#4d96ff" />
      <stop offset="50%" stopColor="#6bcf7f" />
      <stop offset="100%" stopColor="#4d96ff" />
    `,
    neon: `
      <stop offset="0%" stopColor="#ff00ff" />
      <stop offset="33%" stopColor="#00ffff" />
      <stop offset="66%" stopColor="#ffff00" />
      <stop offset="100%" stopColor="#ff00ff" />
    `,
    vintage: `
      <stop offset="0%" stopColor="#8b5a3c" />
      <stop offset="50%" stopColor="#c89b7b" />
      <stop offset="100%" stopColor="#8b5a3c" />
    `,
  };

  return gradients[theme] || gradients.rainbow;
};

const CassetteTape = ({ label = "FOR YOU", theme = "rainbow" }: CassetteTapeProps) => {
  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <svg viewBox="0 0 400 240" className="w-full h-auto drop-shadow-lg">
        {/* Cassette body */}
        <rect x="20" y="40" width="360" height="160" rx="8" fill="#1a1a1a" />
        <rect x="30" y="50" width="340" height="140" rx="6" fill="#2a2a2a" />

        {/* Label area */}
        <rect x="50" y="65" width="300" height="50" fill="#f5f5f5" rx="4" />
        <text
          x="200"
          y="95"
          textAnchor="middle"
          className="text-2xl font-bold italic"
          fill="#333"
        >
          {label}
        </text>

        {/* Theme stripe */}
        <rect x="50" y="125" width="300" height="30" fill={`url(#theme-gradient-${theme})`} />

        {/* Reels */}
        <circle cx="120" cy="155" r="28" fill="#e5e5e5" />
        <circle cx="120" cy="155" r="20" fill="#666" />
        <circle cx="120" cy="155" r="8" fill="#1a1a1a" />

        <circle cx="280" cy="155" r="28" fill="#e5e5e5" />
        <circle cx="280" cy="155" r="20" fill="#666" />
        <circle cx="280" cy="155" r="8" fill="#1a1a1a" />

        {/* Screws */}
        <circle cx="60" cy="70" r="4" fill="#666" />
        <circle cx="340" cy="70" r="4" fill="#666" />
        <circle cx="60" cy="180" r="4" fill="#666" />
        <circle cx="340" cy="180" r="4" fill="#666" />

        {/* Window cutouts */}
        <rect x="80" y="125" width="80" height="60" rx="4" fill="#1a1a1a" opacity="0.3" />
        <rect x="240" y="125" width="80" height="60" rx="4" fill="#1a1a1a" opacity="0.3" />

        {/* Gradient definitions */}
        <defs>
          <linearGradient id={`theme-gradient-${theme}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <g dangerouslySetInnerHTML={{ __html: getThemeGradient(theme) }} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default CassetteTape;

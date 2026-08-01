import React, { useMemo } from 'react';

interface BackgroundStarsProps {
  darkMode?: boolean;
}

export const BackgroundStars: React.FC<BackgroundStarsProps> = ({ darkMode = false }) => {
  // Generate random fixed positions for stars
  const stars = useMemo(() => {
    return Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      top: `${Math.floor(Math.random() * 95)}%`,
      left: `${Math.floor(Math.random() * 95)}%`,
      size: `${12 + Math.floor(Math.random() * 16)}px`,
      duration: `${2 + Math.random() * 3}s`,
      delay: `${Math.random() * 2}s`,
      rotation: `${Math.floor(Math.random() * 360)}deg`,
    }));
  }, []);

  return (
    <div className={`fixed inset-0 overflow-hidden pointer-events-none transition-colors duration-500 z-0 ${
      darkMode 
        ? 'bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900' 
        : 'bg-gradient-to-b from-sky-500 via-indigo-600 to-slate-900'
    }`}>
      {/* Decorative cartoon ambient glow circles */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>
      <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s' }}></div>

      {/* Floating Animated Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute text-yellow-300/80 drop-shadow-[0_0_8px_rgba(253,224,71,0.6)] animate-bounce"
          style={{
            top: star.top,
            left: star.left,
            fontSize: star.size,
            animationDuration: star.duration,
            animationDelay: star.delay,
            transform: `rotate(${star.rotation})`,
          }}
        >
          ★
        </div>
      ))}
    </div>
  );
};

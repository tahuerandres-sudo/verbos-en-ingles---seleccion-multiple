import React from 'react';
import { Volume2, VolumeX, Moon, Sun, Smartphone, Monitor, Home } from 'lucide-react';
import { ScreenState } from '../types';

interface HeaderProps {
  currentScreen: ScreenState;
  score?: number;
  questionIndex?: number;
  totalQuestions?: number;
  soundEnabled: boolean;
  darkMode: boolean;
  mobileFrame: boolean;
  onToggleSound: () => void;
  onToggleDarkMode: () => void;
  onToggleMobileFrame: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentScreen,
  score = 0,
  questionIndex = 0,
  totalQuestions = 20,
  soundEnabled,
  darkMode,
  mobileFrame,
  onToggleSound,
  onToggleDarkMode,
  onToggleMobileFrame,
  onGoHome,
}) => {
  return (
    <header className="relative z-10 w-full px-4 py-3 flex items-center justify-between bg-black/25 backdrop-blur-md border-b border-white/10 text-white rounded-t-2xl shadow-md select-none">
      <div className="flex items-center gap-2">
        {currentScreen !== 'menu' && (
          <button
            onClick={onGoHome}
            id="btn-header-home"
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 transition-all text-white border border-white/20 shadow-sm flex items-center justify-center cursor-pointer"
            title="Menú Principal"
          >
            <Home className="w-5 h-5" />
          </button>
        )}

        {/* Title / Badge */}
        <div className="flex flex-col">
          <span className="font-extrabold text-lg sm:text-xl tracking-wide drop-shadow-md text-amber-300 font-sans flex items-center gap-1.5">
            <span>🎮</span>
            <span>Verbos en Inglés</span>
          </span>
        </div>
      </div>

      {/* Right - Quick Action Controls */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onToggleSound}
          id="btn-header-sound"
          className={`p-2 rounded-xl border transition-all cursor-pointer ${
            soundEnabled 
              ? 'bg-emerald-500/30 text-emerald-300 border-emerald-400/40 hover:bg-emerald-500/40' 
              : 'bg-rose-500/20 text-rose-300 border-rose-400/30 hover:bg-rose-500/30'
          }`}
          title={soundEnabled ? 'Sonido Activado' : 'Sonido Desactivado'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>

        <button
          onClick={onToggleDarkMode}
          id="btn-header-theme"
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-amber-200 transition-all cursor-pointer"
          title={darkMode ? 'Modo Claro' : 'Modo Oscuro'}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button
          onClick={onToggleMobileFrame}
          id="btn-header-frame"
          className="hidden md:flex p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-cyan-200 transition-all cursor-pointer"
          title={mobileFrame ? 'Pantalla Completa' : 'Vista Marco Móvil'}
        >
          {mobileFrame ? <Monitor className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};

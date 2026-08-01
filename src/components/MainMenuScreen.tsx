import React from 'react';
import { Play, BookOpen, Trophy, Settings, Code, Star, Sparkles } from 'lucide-react';
import { ScreenState } from '../types';
import { audioService } from '../services/audioService';

interface MainMenuScreenProps {
  highScore: number;
  onNavigate: (screen: ScreenState) => void;
  onOpenFlutterModal?: () => void;
}

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  highScore,
  onNavigate,
}) => {
  const handleButtonClick = (screen: ScreenState) => {
    audioService.playButtonClickSound();
    onNavigate(screen);
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-[520px] w-full max-w-md mx-auto p-4 text-white text-center select-none animate-fadeIn">
      {/* Top Banner / Logo */}
      <div className="flex flex-col items-center mt-2 mb-4 w-full">
        <div className="relative mb-3">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 border-4 border-white shadow-[0_10px_25px_rgba(251,191,36,0.5)] flex items-center justify-center transform -rotate-3 hover:rotate-0 transition-transform duration-300 cursor-pointer group">
            <span className="text-5xl sm:text-6xl group-hover:scale-110 transition-transform">⚡</span>
          </div>
          <div className="absolute -top-2 -right-2 bg-rose-500 text-white p-1.5 rounded-full border-2 border-white shadow-md animate-bounce">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] uppercase font-sans">
          Verbos en <span className="text-amber-300">Inglés</span>
        </h1>
        <p className="text-sm font-semibold text-cyan-100 mt-1 max-w-xs drop-shadow-sm">
          Aprende más de 300 verbos jugando en español e inglés
        </p>

        {/* High Score Pill */}
        <div className="mt-3 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-amber-400/40 text-amber-300 text-sm font-bold flex items-center gap-1.5 shadow-md">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>Récord Personal: {highScore} pts</span>
        </div>
      </div>

      {/* Main Buttons List */}
      <div className="w-full space-y-3.5 my-2">
        {/* Play Button - Extra Large Cartoon Design */}
        <button
          id="btn-main-start-game"
          onClick={() => handleButtonClick('game')}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white font-black text-xl tracking-wider shadow-[0_6px_0_#047857,0_10px_20px_rgba(16,185,129,0.4)] active:shadow-none active:translate-y-1.5 border-2 border-emerald-200 transition-all cursor-pointer flex items-center justify-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-white/25 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
          <span>JUGAR AHORA</span>
        </button>

        {/* Flashcards Button */}
        <button
          id="btn-main-flashcards"
          onClick={() => handleButtonClick('flashcards')}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-lg shadow-[0_5px_0_#1e3a8a,0_8px_15px_rgba(14,165,233,0.3)] active:shadow-none active:translate-y-1 border border-sky-300/40 transition-all cursor-pointer flex items-center justify-center gap-3"
        >
          <BookOpen className="w-5 h-5 text-cyan-200" />
          <span>Estudiar Verbos (Flashcards)</span>
        </button>

        {/* High Scores Button */}
        <button
          id="btn-main-highscores"
          onClick={() => handleButtonClick('highscores')}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-bold text-lg shadow-[0_5px_0_#9a3412,0_8px_15px_rgba(245,158,11,0.3)] active:shadow-none active:translate-y-1 border border-amber-300/40 transition-all cursor-pointer flex items-center justify-center gap-3"
        >
          <Trophy className="w-5 h-5 text-yellow-200" />
          <span>Mejores Puntajes</span>
        </button>

        {/* Settings Button */}
        <button
          id="btn-main-settings"
          onClick={() => handleButtonClick('settings')}
          className="w-full py-3 px-6 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-base shadow-[0_4px_0_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-1 border border-white/20 transition-all cursor-pointer flex items-center justify-center gap-2.5"
        >
          <Settings className="w-5 h-5 text-indigo-200" />
          <span>Configuración</span>
        </button>
      </div>

      {/* Footer info */}
      <div className="mt-4 text-xs text-white/60 font-medium flex items-center gap-1">
        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        <span>305 Verbos · 15 Segundos · Modo Retroalimentación</span>
      </div>
    </div>
  );
};

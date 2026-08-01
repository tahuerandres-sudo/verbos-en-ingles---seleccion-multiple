import React from 'react';
import { Trophy, Star, Calendar, Trash2, Home } from 'lucide-react';
import { GameSession, ScreenState } from '../types';
import { StorageService } from '../services/storageService';
import { audioService } from '../services/audioService';

interface HighScoresScreenProps {
  sessions: GameSession[];
  onRefresh: () => void;
  onNavigate: (screen: ScreenState) => void;
}

export const HighScoresScreen: React.FC<HighScoresScreenProps> = ({
  sessions,
  onRefresh,
  onNavigate,
}) => {
  const handleClearHistory = () => {
    if (confirm('¿Estás seguro de reiniciar el historial de puntajes?')) {
      StorageService.clearHistory();
      onRefresh();
    }
  };

  const topScore = sessions.length > 0 ? Math.max(...sessions.map((s) => s.totalScore)) : 0;

  return (
    <div className="flex flex-col items-center justify-between min-h-[520px] w-full max-w-md mx-auto p-3 sm:p-4 text-white select-none animate-fadeIn">
      
      {/* Header */}
      <div className="w-full text-center mb-3">
        <h2 className="text-2xl font-black text-amber-300 uppercase tracking-wide flex items-center justify-center gap-2">
          <Trophy className="w-6 h-6 text-amber-400" />
          <span>Mejores Puntajes</span>
        </h2>
        <p className="text-xs text-cyan-200 mt-1">
          Historial de partidas guardado en tu dispositivo
        </p>
      </div>

      {/* Top Banner */}
      <div className="w-full bg-slate-900/80 backdrop-blur-md p-4 rounded-3xl border-2 border-amber-400/80 text-center shadow-lg mb-3">
        <span className="text-xs uppercase font-bold text-slate-400">Récord Máximo Histórico</span>
        <div className="text-4xl font-black text-amber-300 my-1">
          {topScore} Pts
        </div>
        <div className="text-xs text-cyan-200 font-semibold">
          {sessions.length} {sessions.length === 1 ? 'partida jugada' : 'partidas jugadas'}
        </div>
      </div>

      {/* Sessions History List */}
      <div className="w-full space-y-2.5 overflow-y-auto max-h-[300px] pr-1 custom-scrollbar my-2">
        {sessions.length === 0 ? (
          <div className="text-center py-10 bg-black/20 rounded-2xl border border-white/10 p-4">
            <p className="text-sm font-semibold text-cyan-200">¡Aún no has jugado partidas!</p>
            <p className="text-xs text-slate-400 mt-1">Inicia un juego desde el menú principal para registrar tus puntajes.</p>
          </div>
        ) : (
          sessions.map((session, index) => (
            <div
              key={session.id || `session-${index}`}
              className="bg-slate-900/70 p-3.5 rounded-2xl border border-white/15 flex items-center justify-between shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl font-black text-sm flex items-center justify-center ${
                  index === 0
                    ? 'bg-amber-400 text-slate-950 border border-yellow-200'
                    : index === 1
                    ? 'bg-slate-300 text-slate-950'
                    : index === 2
                    ? 'bg-amber-700 text-white'
                    : 'bg-white/10 text-white'
                }`}>
                  #{index + 1}
                </div>

                <div className="flex flex-col text-left">
                  <span className="text-base font-extrabold text-amber-300">
                    {session.totalScore} Pts
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-slate-300">
                    <span className="flex items-center gap-0.5 text-yellow-300">
                      <Star className="w-3 h-3 fill-yellow-300" /> {session.totalStars}
                    </span>
                    <span>•</span>
                    <span className="text-emerald-300">{session.accuracyPercentage}% Aciertos</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end text-[10px] text-slate-400 font-medium">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-cyan-400" />
                  {new Date(session.date).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
                </span>
                <span>Avg: {session.avgTimeSeconds}s/p</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Controls */}
      <div className="w-full space-y-2 mt-2">
        {sessions.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="w-full py-2 px-3 rounded-xl bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 text-xs font-bold border border-rose-500/30 transition-all cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Borrar Historial</span>
          </button>
        )}

        <button
          onClick={() => {
            audioService.playButtonClickSound();
            onNavigate('menu');
          }}
          className="w-full py-3 px-6 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-base shadow-md border border-white/20 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5 text-indigo-200" />
          <span>🏠 Volver al Menú</span>
        </button>
      </div>

    </div>
  );
};

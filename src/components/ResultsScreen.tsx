import React, { useEffect } from 'react';
import { Trophy, Star, CheckCircle, XCircle, Clock, Percent, RotateCcw, Home, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserAnswer, ScreenState } from '../types';
import { audioService } from '../services/audioService';

interface ResultsScreenProps {
  answers: UserAnswer[];
  totalScore: number;
  onNavigate: (screen: ScreenState) => void;
  onPlayAgain: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  answers,
  totalScore,
  onNavigate,
  onPlayAgain,
}) => {
  const totalQuestions = answers.length || 20;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const incorrectCount = totalQuestions - correctCount;
  const totalStars = answers.reduce((sum, a) => sum + a.starsEarned, 0);
  const accuracyPercentage = Math.round((correctCount / totalQuestions) * 100);
  
  const totalTimeSeconds = answers.reduce((sum, a) => sum + a.timeSpentSeconds, 0);
  const avgTimeSeconds = (totalTimeSeconds / totalQuestions).toFixed(1);

  // Trigger celebration music / confetti if high accuracy
  useEffect(() => {
    audioService.playVictoryFanfare();
    if (accuracyPercentage >= 70) {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    }
  }, [accuracyPercentage]);

  // Determine custom performance message
  const getPerformanceBadge = () => {
    if (accuracyPercentage >= 95) {
      return {
        title: "🏆 ¡Sobresaliente!",
        subtitle: "Outstanding! Dominas el vocabulario a nivel experto.",
        color: "from-amber-400 to-yellow-300 text-slate-950",
      };
    } else if (accuracyPercentage >= 85) {
      return {
        title: "🌟 ¡Excelente!",
        subtitle: "Excellent! Gran agilidad y excelente precisión.",
        color: "from-cyan-400 to-teal-300 text-slate-950",
      };
    } else if (accuracyPercentage >= 70) {
      return {
        title: "👏 ¡Gran trabajo!",
        subtitle: "Great Job! Estás avanzando a paso firme.",
        color: "from-emerald-400 to-teal-400 text-slate-950",
      };
    } else if (accuracyPercentage >= 50) {
      return {
        title: "🙂 ¡Sigue practicando!",
        subtitle: "Keep Practicing! Cada intento refuerza tu memoria.",
        color: "from-orange-400 to-amber-300 text-slate-950",
      };
    } else {
      return {
        title: "📚 ¡No te rindas!",
        subtitle: "Don't Give Up! Repasa las tarjetas y vuelve a intentar.",
        color: "from-purple-400 to-pink-300 text-slate-950",
      };
    }
  };

  const badge = getPerformanceBadge();

  return (
    <div className="flex flex-col items-center justify-between min-h-[520px] w-full max-w-md mx-auto p-4 text-white text-center select-none animate-fadeIn">
      
      {/* Top Victory Card */}
      <div className="w-full bg-slate-900/80 backdrop-blur-md p-5 rounded-3xl border-4 border-amber-400/80 shadow-[0_10px_30px_rgba(251,191,36,0.25)] relative overflow-hidden my-2">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl pointer-events-none"></div>

        {/* Performance Badge Header */}
        <div className={`inline-block px-4 py-1.5 rounded-full bg-gradient-to-r ${badge.color} font-black text-sm uppercase tracking-wide shadow-md mb-2`}>
          {badge.title}
        </div>
        <p className="text-xs font-semibold text-cyan-100 max-w-xs mx-auto mb-4">
          {badge.subtitle}
        </p>

        {/* Big Total Score Display */}
        <div className="bg-slate-950/80 p-4 rounded-2xl border border-white/10 mb-4 flex items-center justify-around">
          <div className="flex flex-col items-center">
            <Trophy className="w-8 h-8 text-amber-400 mb-1" />
            <span className="text-xs uppercase font-bold text-slate-400">Puntaje Total</span>
            <span className="text-3xl font-black text-amber-300">{totalScore} Pts</span>
          </div>
          <div className="h-10 w-px bg-white/15"></div>
          <div className="flex flex-col items-center">
            <Star className="w-8 h-8 text-yellow-300 fill-yellow-300 mb-1" />
            <span className="text-xs uppercase font-bold text-slate-400">Estrellas</span>
            <span className="text-3xl font-black text-yellow-300">{totalStars} / 60</span>
          </div>
        </div>

        {/* Detailed Stats Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <div className="bg-emerald-950/40 border border-emerald-500/30 p-2.5 rounded-xl flex items-center gap-2 text-emerald-300">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase text-emerald-200/70">Correctas</span>
              <span className="text-base font-extrabold">{correctCount} de {totalQuestions}</span>
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-500/30 p-2.5 rounded-xl flex items-center gap-2 text-rose-300">
            <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase text-rose-200/70">Incorrectas</span>
              <span className="text-base font-extrabold">{incorrectCount} de {totalQuestions}</span>
            </div>
          </div>

          <div className="bg-cyan-950/40 border border-cyan-500/30 p-2.5 rounded-xl flex items-center gap-2 text-cyan-300">
            <Percent className="w-5 h-5 text-cyan-400 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase text-cyan-200/70">Aciertos</span>
              <span className="text-base font-extrabold">{accuracyPercentage}%</span>
            </div>
          </div>

          <div className="bg-amber-950/40 border border-amber-500/30 p-2.5 rounded-xl flex items-center gap-2 text-amber-300">
            <Clock className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase text-amber-200/70">Tiempo Prom.</span>
              <span className="text-base font-extrabold">{avgTimeSeconds}s / preg</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full space-y-2.5 my-3">
        {/* Play Again */}
        <button
          id="btn-results-play-again"
          onClick={() => {
            audioService.playButtonClickSound();
            onPlayAgain();
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white font-black text-lg tracking-wider shadow-[0_5px_0_#047857] active:shadow-none active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2 border border-emerald-300/40"
        >
          <RotateCcw className="w-5 h-5" />
          <span>🔁 Jugar Nuevamente</span>
        </button>

        {/* Review Answers */}
        <button
          id="btn-results-review-answers"
          onClick={() => {
            audioService.playButtonClickSound();
            onNavigate('review');
          }}
          className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-base shadow-[0_4px_0_#1e3a8a] active:shadow-none active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2 border border-sky-300/40"
        >
          <Eye className="w-5 h-5 text-cyan-200" />
          <span>📊 Revisar Respuestas</span>
        </button>

        {/* Back to Menu */}
        <button
          id="btn-results-main-menu"
          onClick={() => {
            audioService.playButtonClickSound();
            onNavigate('menu');
          }}
          className="w-full py-3 px-6 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-base shadow-[0_4px_0_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2 border border-white/20"
        >
          <Home className="w-5 h-5 text-indigo-200" />
          <span>🏠 Volver al Menú Principal</span>
        </button>
      </div>

    </div>
  );
};

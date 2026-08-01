import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Volume2, ArrowLeft, Search } from 'lucide-react';
import { UserAnswer, ScreenState } from '../types';
import { audioService } from '../services/audioService';

interface ReviewScreenProps {
  answers: UserAnswer[];
  speechRate: number;
  onNavigate: (screen: ScreenState) => void;
}

export const ReviewScreen: React.FC<ReviewScreenProps> = ({
  answers,
  speechRate,
  onNavigate,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredAnswers = answers.filter(
    (a) =>
      a.verb.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.verb.spanish.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center min-h-[520px] w-full max-w-md mx-auto p-3 sm:p-4 text-white select-none animate-fadeIn">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-3">
        <button
          onClick={() => {
            audioService.playButtonClickSound();
            onNavigate('results');
          }}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20 flex items-center gap-1 text-xs font-bold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver</span>
        </button>
        <h2 className="text-xl font-black text-amber-300 uppercase tracking-wide">
          📊 Revisar Respuestas
        </h2>
        <div className="w-16"></div>
      </div>

      {/* Search Filter */}
      <div className="relative w-full mb-3">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar verbo o traducción..."
          className="w-full pl-9 pr-3 py-2 bg-slate-900/80 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors"
        />
      </div>

      {/* 20 Questions List */}
      <div className="w-full space-y-3 overflow-y-auto max-h-[460px] pr-1 custom-scrollbar">
        {filteredAnswers.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-xs">
            No se encontraron verbos que coincidan.
          </div>
        ) : (
          filteredAnswers.map((item) => {
            const isCorrect = item.isCorrect;
            const isTimeout = item.status === 'timeout';

            return (
              <div
                key={`review-${item.questionNumber}`}
                className={`p-3.5 rounded-2xl border-2 text-left relative transition-all ${
                  isCorrect
                    ? 'bg-emerald-950/40 border-emerald-500/40'
                    : isTimeout
                    ? 'bg-amber-950/40 border-amber-500/40'
                    : 'bg-rose-950/40 border-rose-500/40'
                }`}
              >
                {/* Status Badge */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-300">
                      #{item.questionNumber}
                    </span>
                    <span className="text-lg font-black text-amber-300 uppercase tracking-wider">
                      {item.verb.english}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {isCorrect && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-400/40">
                        <CheckCircle className="w-3.5 h-3.5" /> Correcta (+{item.pointsEarned} pts)
                      </span>
                    )}
                    {isTimeout && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold border border-amber-400/40">
                        <Clock className="w-3.5 h-3.5" /> Tiempo Agotado
                      </span>
                    )}
                    {!isCorrect && !isTimeout && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-bold border border-rose-400/40">
                        <XCircle className="w-3.5 h-3.5" /> Incorrecta
                      </span>
                    )}
                  </div>
                </div>

                {/* Answer Comparisons */}
                <div className="text-xs space-y-1 mb-2 bg-black/30 p-2.5 rounded-xl">
                  {!isCorrect && !isTimeout && (
                    <div className="text-rose-300 flex justify-between">
                      <span className="text-slate-400">Tu respuesta:</span>
                      <span className="font-semibold">{item.selectedOption}</span>
                    </div>
                  )}
                  <div className="text-emerald-300 flex justify-between">
                    <span className="text-slate-400">Respuesta correcta:</span>
                    <span className="font-bold">{item.correctOption}</span>
                  </div>
                  <div className="text-slate-300 flex justify-between text-[10px]">
                    <span className="text-slate-400">Tiempo empleado:</span>
                    <span>{item.timeSpentSeconds}s</span>
                  </div>
                </div>

                {/* Explanation */}
                <p className="text-[11px] text-cyan-200/90 italic mb-1.5">
                  "{item.verb.explanation}"
                </p>

                {/* Example sentence & translation */}
                <div className="text-[11px] bg-slate-900/60 p-2 rounded-lg border border-white/10 mb-2">
                  <p className="font-semibold text-white">"{item.verb.example}"</p>
                  <p className="text-amber-200/80 italic text-[10px]">"{item.verb.translation}"</p>
                </div>

                {/* Audio Button */}
                <button
                  onClick={() => audioService.speakVerb(item.verb.english, speechRate)}
                  className="w-full py-1.5 px-3 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-200 text-xs font-bold border border-cyan-400/30 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Volume2 className="w-3.5 h-3.5 text-cyan-300" />
                  <span>Escuchar Pronunciación</span>
                </button>

              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

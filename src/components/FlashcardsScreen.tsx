import React, { useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight, Shuffle, RotateCw, BookOpen, Search } from 'lucide-react';
import { VERBS_DATABASE } from '../data/verbs';
import { audioService } from '../services/audioService';

interface FlashcardsScreenProps {
  speechRate: number;
}

export const FlashcardsScreen: React.FC<FlashcardsScreenProps> = ({ speechRate }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredVerbs = VERBS_DATABASE.filter(
    (v) =>
      v.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.spanish.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeVerb = filteredVerbs[currentIndex] || VERBS_DATABASE[0];

  const handleNext = () => {
    setIsFlipped(false);
    audioService.playButtonClickSound();
    setCurrentIndex((prev) => (prev + 1) % filteredVerbs.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    audioService.playButtonClickSound();
    setCurrentIndex((prev) => (prev - 1 + filteredVerbs.length) % filteredVerbs.length);
  };

  const handleRandom = () => {
    setIsFlipped(false);
    audioService.playButtonClickSound();
    const randomIndex = Math.floor(Math.random() * filteredVerbs.length);
    setCurrentIndex(randomIndex);
  };

  const handleFlip = () => {
    audioService.playButtonClickSound();
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-[520px] w-full max-w-md mx-auto p-3 sm:p-4 text-white select-none animate-fadeIn">
      {/* Title & Counter */}
      <div className="w-full text-center mb-2">
        <h2 className="text-xl font-black text-amber-300 uppercase tracking-wide flex items-center justify-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-300" />
          <span>Tarjeta de Estudio (Flashcards)</span>
        </h2>
        <p className="text-xs text-cyan-200 mt-0.5">
          Tarjeta {currentIndex + 1} de {filteredVerbs.length} verbos
        </p>
      </div>

      {/* Search Input */}
      <div className="relative w-full mb-3">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentIndex(0);
            setIsFlipped(false);
          }}
          placeholder="Buscar un verbo específico..."
          className="w-full pl-9 pr-3 py-2 bg-slate-900/80 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors"
        />
      </div>

      {/* THE FLASHCARD (FLIP ANIMATION CONTAINER) */}
      <div className="w-full my-2 perspective-1000 min-h-[300px] relative">
        <div
          onClick={handleFlip}
          className={`w-full min-h-[300px] rounded-3xl cursor-pointer transition-transform duration-500 preserve-3d shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT FACE (ENGLISH VERB) */}
          <div className="absolute inset-0 w-full h-full p-6 rounded-3xl border-4 border-cyan-300 bg-gradient-to-b from-sky-600 via-indigo-700 to-slate-900 backface-hidden flex flex-col justify-between text-center select-none">
            {/* Front Header */}
            <div className="flex justify-between items-center text-xs font-bold text-cyan-200 uppercase tracking-wider">
              <span>Inglés</span>
              <span className="flex items-center gap-1 text-[11px] bg-white/10 px-2 py-0.5 rounded-full border border-white/20">
                <RotateCw className="w-3 h-3" /> Toca para voltear
              </span>
            </div>

            {/* Front Center Content */}
            <div className="my-auto py-2">
              <h3 className="text-4xl sm:text-5xl font-black text-amber-300 tracking-wider uppercase mb-2 drop-shadow-md">
                {activeVerb.english}
              </h3>
              <p className="text-xs text-cyan-100 italic">
                Presiona el botón abajo para escuchar la pronunciación
              </p>
            </div>

            {/* Front Footer Example */}
            <div className="bg-black/40 p-3 rounded-2xl border border-white/15 text-xs text-left">
              <span className="text-[10px] font-bold text-amber-300 uppercase block mb-1">
                Ejemplo de uso:
              </span>
              <p className="font-semibold text-white italic">"{activeVerb.example}"</p>
            </div>
          </div>

          {/* BACK FACE (ESPAÑOL VERB & EXPLANATION) */}
          <div className="absolute inset-0 w-full h-full p-6 rounded-3xl border-4 border-amber-400 bg-gradient-to-b from-indigo-900 via-purple-950 to-slate-900 backface-hidden rotate-y-180 flex flex-col justify-between text-center select-none">
            {/* Back Header */}
            <div className="flex justify-between items-center text-xs font-bold text-amber-200 uppercase tracking-wider">
              <span>Español</span>
              <span className="flex items-center gap-1 text-[11px] bg-white/10 px-2 py-0.5 rounded-full border border-white/20">
                <RotateCw className="w-3 h-3" /> Toca para voltear
              </span>
            </div>

            {/* Back Center Content */}
            <div className="my-auto py-2">
              <h3 className="text-3xl sm:text-4xl font-black text-emerald-400 tracking-wider mb-2">
                {activeVerb.spanish}
              </h3>
              <p className="text-xs text-cyan-200/90 italic bg-black/30 p-2.5 rounded-xl border border-white/10 max-w-xs mx-auto">
                "{activeVerb.explanation}"
              </p>
            </div>

            {/* Back Footer Example Translation */}
            <div className="bg-black/40 p-3 rounded-2xl border border-white/15 text-xs text-left">
              <span className="text-[10px] font-bold text-amber-300 uppercase block mb-1">
                Traducción de la frase:
              </span>
              <p className="text-amber-200 font-semibold italic text-xs">
                "{activeVerb.translation}"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Audio Button */}
      <button
        id="btn-flashcard-audio"
        onClick={(e) => {
          e.stopPropagation();
          audioService.speakVerb(activeVerb.english, speechRate);
        }}
        className="w-full py-2.5 px-4 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 font-bold text-xs border border-cyan-400/40 transition-all cursor-pointer flex items-center justify-center gap-2 my-2"
      >
        <Volume2 className="w-4 h-4 text-cyan-300" />
        <span>Escuchar Pronunciación ("{activeVerb.english}")</span>
      </button>

      {/* Navigation Controls (Previous, Random, Next) */}
      <div className="w-full grid grid-cols-3 gap-2 mt-1">
        <button
          id="btn-flashcard-prev"
          onClick={handlePrev}
          className="py-3 px-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs shadow-md border border-white/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Anterior</span>
        </button>

        <button
          id="btn-flashcard-random"
          onClick={handleRandom}
          className="py-3 px-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-bold text-xs shadow-md border border-amber-300/40 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
        >
          <Shuffle className="w-4 h-4" />
          <span>Aleatorio</span>
        </button>

        <button
          id="btn-flashcard-next"
          onClick={handleNext}
          className="py-3 px-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs shadow-md border border-white/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
        >
          <span>Siguiente</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};

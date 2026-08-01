import React, { useState, useEffect, useRef } from 'react';
import { Volume2, ChevronRight, CheckCircle2, XCircle, Clock, Star, Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Verb, QuestionOption, UserAnswer } from '../types';
import { getRandomQuestions, generateOptionsForVerb } from '../data/verbs';
import { audioService } from '../services/audioService';

interface GameScreenProps {
  onFinishGame: (answers: UserAnswer[], totalScore: number) => void;
  speechRate: number;
}

export const GameScreen: React.FC<GameScreenProps> = ({ onFinishGame, speechRate }) => {
  const TOTAL_QUESTIONS = 20;
  const TIMER_MAX_SECONDS = 15;

  // Game session questions
  const [questions, setQuestions] = useState<Verb[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [currentOptions, setCurrentOptions] = useState<QuestionOption[]>([]);
  
  // Game scores
  const [score, setScore] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  // Timer state
  const [timeLeft, setTimeLeft] = useState<number>(TIMER_MAX_SECONDS);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  
  // Feedback state
  const [feedback, setFeedback] = useState<{
    show: boolean;
    status: 'correct' | 'incorrect' | 'timeout';
    selectedOption: string | null;
    stars: number;
    points: number;
    timeSpent: number;
    totalStars: number;
  } | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  // Initialize questions on mount
  useEffect(() => {
    const randomVerbs = getRandomQuestions(50);
    setQuestions(randomVerbs);
    if (randomVerbs.length > 0) {
      setCurrentOptions(generateOptionsForVerb(randomVerbs[0]));
      startQuestionTimer();
    }
  }, []);

  // Timer Handler
  const startQuestionTimer = () => {
    setTimeLeft(TIMER_MAX_SECONDS);
    setTimerRunning(true);
    startTimeRef.current = Date.now();
  };

  useEffect(() => {
    if (!timerRunning || feedback?.show) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return Math.max(0, prev - 0.1);
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning, feedback?.show]);

  // Calculate current active stars based on elapsed time
  const getStarsForTime = (timeRemaining: number): number => {
    const timeSpent = TIMER_MAX_SECONDS - timeRemaining;
    if (timeSpent <= 5.0) return 3;
    if (timeSpent <= 10.0) return 2;
    if (timeSpent < 15.0) return 1;
    return 0;
  };

  // Calculate points for stars
  const getPointsForStars = (stars: number): number => {
    if (stars === 3) return 30;
    if (stars === 2) return 20;
    if (stars === 1) return 10;
    return 0;
  };

  // Handle Option Selection
  const handleSelectOption = (option: QuestionOption) => {
    if (!timerRunning || feedback?.show) return;

    setTimerRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);

    const timeSpent = (Date.now() - startTimeRef.current) / 1000;
    const currentVerb = questions[currentIndex];
    const isCorrect = option.isCorrect;

    let starsEarned = 0;
    let pointsEarned = 0;

    if (isCorrect) {
      starsEarned = getStarsForTime(timeLeft);
      pointsEarned = getPointsForStars(starsEarned);
      setScore((prev) => prev + pointsEarned);

      audioService.playCorrectSound();
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } else {
      audioService.playIncorrectSound();
    }

    const answerRecord: UserAnswer = {
      questionNumber: currentIndex + 1,
      verb: currentVerb,
      selectedOption: option.spanish,
      correctOption: currentVerb.spanish,
      isCorrect,
      timeSpentSeconds: Math.min(15, parseFloat(timeSpent.toFixed(1))),
      starsEarned,
      pointsEarned,
      status: isCorrect ? 'correct' : 'incorrect',
    };

    const updatedAnswers = [...userAnswers, answerRecord];
    const totalStarsAccumulated = updatedAnswers.reduce((sum, a) => sum + a.starsEarned, 0);

    setUserAnswers(updatedAnswers);

    setFeedback({
      show: true,
      status: isCorrect ? 'correct' : 'incorrect',
      selectedOption: option.spanish,
      stars: starsEarned,
      points: pointsEarned,
      timeSpent: Math.min(15, parseFloat(timeSpent.toFixed(1))),
      totalStars: totalStarsAccumulated,
    });
  };

  // Handle Time Expired
  const handleTimeout = () => {
    setTimerRunning(false);
    const currentVerb = questions[currentIndex];
    audioService.playTimeoutSound();

    const answerRecord: UserAnswer = {
      questionNumber: currentIndex + 1,
      verb: currentVerb,
      selectedOption: null,
      correctOption: currentVerb.spanish,
      isCorrect: false,
      timeSpentSeconds: 15.0,
      starsEarned: 0,
      pointsEarned: 0,
      status: 'timeout',
    };

    const updatedAnswers = [...userAnswers, answerRecord];
    const totalStarsAccumulated = updatedAnswers.reduce((sum, a) => sum + a.starsEarned, 0);

    setUserAnswers(updatedAnswers);

    setFeedback({
      show: true,
      status: 'timeout',
      selectedOption: null,
      stars: 0,
      points: 0,
      timeSpent: 15.0,
      totalStars: totalStarsAccumulated,
    });
  };

  // Handle Next Question ("CONTINUAR" button) - Unlimited Mode
  const handleContinue = () => {
    audioService.playQuestionChangeSound();
    setFeedback(null);

    const nextIndex = currentIndex + 1;
    let availableQuestions = questions;

    if (nextIndex >= availableQuestions.length) {
      const moreQuestions = getRandomQuestions(50);
      availableQuestions = [...availableQuestions, ...moreQuestions];
      setQuestions(availableQuestions);
    }

    setCurrentIndex(nextIndex);
    const nextVerb = availableQuestions[nextIndex];
    if (nextVerb) {
      setCurrentOptions(generateOptionsForVerb(nextVerb));
      startQuestionTimer();
    }
  };

  // Handle Game Restart on Incorrect / Timeout Answer
  const handleRestart = () => {
    audioService.playButtonClickSound();
    setFeedback(null);
    const newQuestions = getRandomQuestions(50);
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setScore(0);
    setUserAnswers([]);
    if (newQuestions.length > 0) {
      setCurrentOptions(generateOptionsForVerb(newQuestions[0]));
      startQuestionTimer();
    }
  };

  const currentVerb = questions[currentIndex];
  const activeStars = getStarsForTime(timeLeft);
  const timerPercentage = (timeLeft / TIMER_MAX_SECONDS) * 100;

  if (!currentVerb) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-white">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-3 font-semibold">Cargando preguntas...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-between w-full max-w-md mx-auto p-3 sm:p-4 text-white select-none">
      
      {/* TIME BAR & STAR REWARD SYSTEM */}
      <div className="w-full bg-slate-900/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/15 shadow-lg mb-4">
        
        {/* Three Reward Stars Header */}
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs font-bold text-cyan-200 uppercase tracking-wider flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-cyan-300" />
            <span>Premio de Pregunta</span>
          </span>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((starNum) => {
              const isEarned = activeStars >= starNum;
              return (
                <div
                  key={starNum}
                  className={`transition-all duration-300 transform ${
                    isEarned
                      ? 'scale-110 text-amber-300 drop-shadow-[0_0_10px_rgba(252,211,77,0.9)] animate-pulse'
                      : 'scale-90 text-slate-600 opacity-40'
                  }`}
                >
                  <Star className="w-6 h-6 fill-current" />
                </div>
              );
            })}
          </div>
        </div>

        {/* 15-Second Progress Bar */}
        <div className="relative w-full h-4 bg-slate-950 rounded-full overflow-hidden border border-white/20 shadow-inner">
          <div
            className={`h-full transition-all duration-100 rounded-full ${
              timeLeft > 10
                ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                : timeLeft > 5
                ? 'bg-gradient-to-r from-amber-400 to-yellow-300'
                : 'bg-gradient-to-r from-rose-500 to-pink-500 animate-pulse'
            }`}
            style={{ width: `${timerPercentage}%` }}
          />
        </div>

        <div className="flex justify-between items-center text-[11px] font-semibold text-white/70 mt-1.5 px-1">
          <span>{timeLeft.toFixed(1)}s restantes</span>
          <span>
            {activeStars === 3 ? '⭐ 30 Pts (rápido)' : activeStars === 2 ? '⭐⭐ 20 Pts' : activeStars === 1 ? '⭐ 10 Pts' : '0 Pts (agotado)'}
          </span>
        </div>
      </div>

      {/* CENTRAL QUESTION CARD (LARGE VERB) */}
      <div className="w-full my-2">
        <div className="bg-gradient-to-b from-indigo-800/90 to-slate-900/90 border-4 border-cyan-400/50 rounded-3xl p-6 text-center shadow-[0_10px_30px_rgba(14,165,233,0.3)] relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-cyan-400/20 rounded-full blur-xl pointer-events-none"></div>
          
          <span className="text-xs uppercase tracking-widest font-bold text-cyan-300 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-400/30">
            ¿Cómo se traduce?
          </span>

          <h2 className="text-4xl sm:text-5xl font-black text-amber-300 tracking-wider my-3 drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] font-sans uppercase">
            {currentVerb.english}
          </h2>

          <button
            onClick={() => audioService.speakVerb(currentVerb.english, speechRate)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-cyan-200 transition-all cursor-pointer active:scale-95"
            title="Escuchar Pronunciación"
          >
            <Volume2 className="w-4 h-4 text-cyan-300" />
            <span>Escuchar</span>
          </button>
        </div>
      </div>

      {/* SIX OPTION BUTTONS (SHUFFLED) */}
      <div className="w-full grid grid-cols-2 gap-3 my-3">
        {currentOptions.map((option, idx) => (
          <button
            key={`${option.id}-${idx}`}
            id={`btn-option-${idx}`}
            onClick={() => handleSelectOption(option)}
            disabled={feedback?.show}
            className="py-3.5 px-3 rounded-2xl bg-gradient-to-b from-white/20 to-white/10 hover:from-cyan-500/40 hover:to-blue-600/40 active:from-cyan-400/60 active:to-blue-500/60 text-white font-black text-base sm:text-lg tracking-wide border-2 border-white/30 hover:border-cyan-300 shadow-[0_4px_0_rgba(0,0,0,0.3)] active:shadow-none active:translate-y-1 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center text-center break-words"
          >
            {option.spanish}
          </button>
        ))}
      </div>

      {/* FEEDBACK OVERLAY SCREEN / MODAL (CRITICAL REQUIREMENT) */}
      {feedback?.show && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border-4 border-amber-400 shadow-[0_0_50px_rgba(251,191,36,0.3)] text-white p-5 text-center relative overflow-hidden animate-bounceIn">
            
            {/* Header Feedback Status */}
            {feedback.status === 'correct' && (
              <div className="flex flex-col items-center mb-1">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border-2 border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)] mb-2">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-emerald-400 uppercase tracking-wide">
                  ✅ ¡Respuesta Correcta!
                </h3>

                {/* 3 Interactive Star Icons */}
                <div className="flex items-center justify-center gap-2.5 my-2">
                  {[1, 2, 3].map((starNum) => {
                    const isEarned = feedback.stars >= starNum;
                    return (
                      <div
                        key={starNum}
                        className={`transition-all duration-300 transform ${
                          isEarned
                            ? 'scale-125 text-amber-300 drop-shadow-[0_0_12px_rgba(252,211,77,1)] animate-bounce'
                            : 'scale-90 text-slate-700 opacity-40'
                        }`}
                      >
                        <Star className="w-9 h-9 fill-current" />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {feedback.status === 'incorrect' && (
              <div className="flex flex-col items-center mb-1">
                <div className="w-14 h-14 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center border-2 border-rose-400 shadow-md mb-2">
                  <XCircle className="w-9 h-9" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-rose-400 uppercase tracking-wide">
                  ❌ ¡Incorrecto!
                </h3>
              </div>
            )}

            {feedback.status === 'timeout' && (
              <div className="flex flex-col items-center mb-1">
                <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center border-2 border-amber-400 shadow-md mb-2">
                  <Clock className="w-9 h-9 animate-bounce" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-amber-400 uppercase tracking-wide">
                  ⏰ ¡Tiempo Agotado!
                </h3>
              </div>
            )}

            {/* VERY LARGE RECTANGLE / BANNER SHOWING TOTAL STARS */}
            <div className="w-full my-3 p-4 bg-gradient-to-b from-amber-500/30 via-amber-500/15 to-yellow-600/20 rounded-3xl border-4 border-amber-400/90 shadow-[0_0_35px_rgba(251,191,36,0.35)] flex flex-col items-center justify-center relative overflow-hidden">
              <div className="flex items-center gap-2 text-amber-300 font-black text-xs sm:text-sm uppercase tracking-widest mb-1">
                <Sparkles className="w-5 h-5 text-yellow-300 animate-spin" />
                <span>TOTAL DE ESTRELLAS GANADAS</span>
              </div>

              <div className="flex items-center justify-center gap-3 my-1.5">
                <Star className="w-10 h-10 sm:w-12 sm:h-12 text-amber-300 fill-amber-300 drop-shadow-[0_0_15px_rgba(252,211,77,1)] animate-bounce" />
                <span className="text-5xl sm:text-6xl font-black text-amber-300 tracking-tight drop-shadow-[0_0_25px_rgba(251,191,36,0.9)]">
                  {feedback.totalStars}
                </span>
                <Star className="w-10 h-10 sm:w-12 sm:h-12 text-amber-300 fill-amber-300 drop-shadow-[0_0_15px_rgba(252,211,77,1)] animate-bounce" />
              </div>

              {feedback.status === 'correct' && (
                <div className="mt-2 pt-2 border-t border-amber-400/40 w-full flex items-center justify-center">
                  <span className="bg-amber-400/25 text-amber-200 px-3 py-1 rounded-full border border-amber-400/40 text-xs font-extrabold tracking-wide">
                    +{feedback.stars} {feedback.stars === 1 ? 'estrella ganada' : 'estrellas ganadas'} en esta pregunta (+{feedback.points} pts)
                  </span>
                </div>
              )}
            </div>

            {/* Verb & Answer details */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-white/10 text-left my-3 text-sm space-y-2">
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-xs font-bold text-slate-400 uppercase">Verbo en inglés:</span>
                <span className="font-extrabold text-amber-300 text-lg uppercase">{currentVerb.english}</span>
              </div>

              {feedback.status === 'incorrect' && (
                <div className="flex justify-between items-center border-b border-white/10 pb-2 text-rose-300">
                  <span className="text-xs font-bold text-slate-400 uppercase">Tu respuesta:</span>
                  <span className="font-bold">{feedback.selectedOption}</span>
                </div>
              )}

              <div className="flex justify-between items-center border-b border-white/10 pb-2 text-emerald-300">
                <span className="text-xs font-bold text-slate-400 uppercase">Traducción correcta:</span>
                <span className="font-extrabold text-emerald-400 text-base">{currentVerb.spanish}</span>
              </div>

              {/* Explanation */}
              <div className="pt-1">
                <span className="text-xs font-bold text-cyan-300 uppercase block mb-1">Explicación:</span>
                <p className="text-xs text-cyan-100/90 leading-relaxed italic bg-cyan-950/40 p-2 rounded-lg border border-cyan-800/40">
                  "{currentVerb.explanation}"
                </p>
              </div>

              {/* Example usage */}
              <div className="pt-1">
                <span className="text-xs font-bold text-amber-300 uppercase block mb-1">Ejemplo de uso:</span>
                <p className="text-xs text-white font-medium italic">"{currentVerb.example}"</p>
                <p className="text-xs text-amber-200/80 italic mt-0.5">"{currentVerb.translation}"</p>
              </div>
            </div>

            {/* Pronunciation Audio Button */}
            <button
              id="btn-feedback-speech"
              onClick={() => audioService.speakVerb(currentVerb.english, speechRate)}
              className="w-full py-2.5 px-4 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 font-bold text-xs border border-cyan-400/40 transition-all cursor-pointer flex items-center justify-center gap-2 mb-3"
            >
              <Volume2 className="w-4 h-4 text-cyan-300" />
              <span>🔊 Escuchar Pronunciación</span>
            </button>

            {/* DYNAMIC ACTION BUTTON: CONTINUAR IF CORRECT, EMPEZAR DE NUEVO IF INCORRECT */}
            {feedback.status === 'correct' ? (
              <button
                id="btn-feedback-continue"
                onClick={handleContinue}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xl tracking-wider shadow-[0_5px_0_#b45309] active:shadow-none active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2 group border-2 border-yellow-200"
              >
                <span>CONTINUAR</span>
                <ChevronRight className="w-6 h-6 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                id="btn-feedback-restart"
                onClick={handleRestart}
                className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-400 hover:to-red-500 text-white font-black text-xl tracking-wider shadow-[0_5px_0_#9f1239] active:shadow-none active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2 group border-2 border-rose-300"
              >
                <RotateCcw className="w-6 h-6 text-white group-hover:-rotate-90 transition-transform" />
                <span>EMPEZAR DE NUEVO</span>
              </button>
            )}

          </div>
        </div>
      )}

    </div>
  );
};

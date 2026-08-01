import { useState, useEffect } from 'react';
import { ScreenState, UserAnswer, GameSession, AppSettings } from './types';
import { StorageService } from './services/storageService';
import { audioService } from './services/audioService';
import { BackgroundStars } from './components/BackgroundStars';
import { Header } from './components/Header';
import { MainMenuScreen } from './components/MainMenuScreen';
import { GameScreen } from './components/GameScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { ReviewScreen } from './components/ReviewScreen';
import { FlashcardsScreen } from './components/FlashcardsScreen';
import { HighScoresScreen } from './components/HighScoresScreen';
import { SettingsScreen } from './components/SettingsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('menu');
  const [settings, setSettings] = useState<AppSettings>(() => StorageService.getSettings());
  const [gameSessions, setGameSessions] = useState<GameSession[]>(() => StorageService.getGameSessions());
  const [lastGameAnswers, setLastGameAnswers] = useState<UserAnswer[]>([]);
  const [lastGameScore, setLastGameScore] = useState<number>(0);

  // Sync mute state on mount
  useEffect(() => {
    audioService.setMuted(!settings.soundEnabled);
  }, [settings.soundEnabled]);

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    StorageService.saveSettings(updated);
  };

  const handleFinishGame = (answers: UserAnswer[], totalScore: number) => {
    setLastGameAnswers(answers);
    setLastGameScore(totalScore);

    const totalStars = answers.reduce((sum, a) => sum + a.starsEarned, 0);
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const incorrectCount = answers.filter((a) => a.status === 'incorrect').length;
    const timeoutCount = answers.filter((a) => a.status === 'timeout').length;
    const accuracyPercentage = Math.round((correctCount / (answers.length || 20)) * 100);
    const totalTime = answers.reduce((sum, a) => sum + a.timeSpentSeconds, 0);
    const avgTimeSeconds = parseFloat((totalTime / (answers.length || 20)).toFixed(1));

    const newSession: GameSession = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      answers,
      totalScore,
      totalStars,
      correctCount,
      incorrectCount,
      timeoutCount,
      accuracyPercentage,
      avgTimeSeconds,
    };

    StorageService.saveGameSession(newSession);
    setGameSessions(StorageService.getGameSessions());
    setCurrentScreen('results');
  };

  const highScore = StorageService.getHighScore();

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center relative overflow-x-hidden font-sans ${settings.darkMode ? 'dark text-white' : ''}`}>
      {/* Background with animated cartoon stars */}
      <BackgroundStars darkMode={settings.darkMode} />

      {/* Main Container or Android Mobile Frame */}
      <main
        className={`w-full transition-all duration-300 relative z-10 flex flex-col my-auto ${
          settings.mobileFrame
            ? 'max-w-[430px] my-2 sm:my-6 rounded-[36px] sm:rounded-[44px] border-[6px] sm:border-[10px] border-slate-900 bg-slate-950/90 shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden'
            : 'max-w-xl p-2 sm:p-4 bg-slate-950/80 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl'
        }`}
      >
        {/* Mobile Camera Punch Hole Notch */}
        {settings.mobileFrame && (
          <div className="w-full bg-slate-900 py-1 flex items-center justify-center border-b border-white/10 select-none">
            <div className="w-16 h-3 bg-black rounded-full flex items-center justify-end px-2 gap-1 border border-white/10">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500/80"></div>
              <div className="w-1 h-1 rounded-full bg-slate-700"></div>
            </div>
          </div>
        )}

        {/* Navigation Top Header Bar */}
        <Header
          currentScreen={currentScreen}
          score={lastGameScore}
          questionIndex={lastGameAnswers.length > 0 && currentScreen === 'game' ? lastGameAnswers.length : 0}
          totalQuestions={20}
          soundEnabled={settings.soundEnabled}
          darkMode={settings.darkMode}
          mobileFrame={settings.mobileFrame}
          onToggleSound={() => handleUpdateSettings({ soundEnabled: !settings.soundEnabled })}
          onToggleDarkMode={() => handleUpdateSettings({ darkMode: !settings.darkMode })}
          onToggleMobileFrame={() => handleUpdateSettings({ mobileFrame: !settings.mobileFrame })}
          onGoHome={() => setCurrentScreen('menu')}
        />

        {/* Screen Switcher */}
        <div className="p-2 sm:p-4 flex-1 flex flex-col justify-center">
          {currentScreen === 'menu' && (
            <MainMenuScreen
              highScore={highScore}
              onNavigate={(screen) => setCurrentScreen(screen)}
            />
          )}

          {currentScreen === 'game' && (
            <GameScreen
              key={Date.now()}
              speechRate={settings.speechRate}
              onFinishGame={handleFinishGame}
            />
          )}

          {currentScreen === 'results' && (
            <ResultsScreen
              answers={lastGameAnswers}
              totalScore={lastGameScore}
              onNavigate={(screen) => setCurrentScreen(screen)}
              onPlayAgain={() => setCurrentScreen('game')}
            />
          )}

          {currentScreen === 'review' && (
            <ReviewScreen
              answers={lastGameAnswers}
              speechRate={settings.speechRate}
              onNavigate={(screen) => setCurrentScreen(screen)}
            />
          )}

          {currentScreen === 'flashcards' && (
            <FlashcardsScreen speechRate={settings.speechRate} />
          )}

          {currentScreen === 'highscores' && (
            <HighScoresScreen
              sessions={gameSessions}
              onRefresh={() => setGameSessions(StorageService.getGameSessions())}
              onNavigate={(screen) => setCurrentScreen(screen)}
            />
          )}

          {currentScreen === 'settings' && (
            <SettingsScreen
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onNavigate={(screen) => setCurrentScreen(screen)}
            />
          )}
        </div>

        {/* Bottom Android Home Bar indicator when in mobile frame mode */}
        {settings.mobileFrame && (
          <div className="w-full py-2 flex items-center justify-center bg-slate-900 border-t border-white/10 select-none">
            <div className="w-28 h-1 bg-white/40 rounded-full"></div>
          </div>
        )}
      </main>
    </div>
  );
}

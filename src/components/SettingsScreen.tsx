import React from 'react';
import { Settings, Volume2, VolumeX, Moon, Sun, Smartphone, Monitor, Code, Home } from 'lucide-react';
import { AppSettings, ScreenState } from '../types';
import { audioService } from '../services/audioService';

interface SettingsScreenProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onNavigate: (screen: ScreenState) => void;
  onOpenFlutterModal?: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  onNavigate,
}) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-[520px] w-full max-w-md mx-auto p-3 sm:p-4 text-white select-none animate-fadeIn">
      
      {/* Header */}
      <div className="w-full text-center mb-3">
        <h2 className="text-2xl font-black text-amber-300 uppercase tracking-wide flex items-center justify-center gap-2">
          <Settings className="w-6 h-6 text-indigo-200" />
          <span>Configuración</span>
        </h2>
        <p className="text-xs text-cyan-200 mt-1">
          Personaliza la experiencia del juego y el audio
        </p>
      </div>

      {/* Settings Options List */}
      <div className="w-full space-y-3.5 my-2">
        
        {/* Sound Effects Toggle */}
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-white/15 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${settings.soundEnabled ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' : 'bg-rose-500/20 text-rose-300 border-rose-400/30'}`}>
              {settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-white">Efectos de Sonido</span>
              <span className="text-xs text-slate-400">Sonidos de respuestas y botones</span>
            </div>
          </div>

          <button
            onClick={() => {
              const updated = !settings.soundEnabled;
              audioService.setMuted(!updated);
              onUpdateSettings({ soundEnabled: updated });
              if (updated) audioService.playButtonClickSound();
            }}
            className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 cursor-pointer ${
              settings.soundEnabled ? 'bg-emerald-500' : 'bg-slate-700'
            }`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 shadow-md ${
              settings.soundEnabled ? 'translate-x-5' : 'translate-x-0'
            }`} />
          </button>
        </div>

        {/* Speech Speed Rate */}
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-white/15 text-left shadow-md">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-bold text-white">Velocidad de Pronunciación</span>
            <span className="text-xs font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-400/30">
              {settings.speechRate === 0.8 ? 'Lenta (0.8x)' : settings.speechRate === 1.1 ? 'Rápida (1.1x)' : 'Normal (0.9x)'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-2">
            {[
              { label: '🐢 Lenta', value: 0.8 },
              { label: '🚶 Normal', value: 0.9 },
              { label: '⚡ Rápida', value: 1.1 },
            ].map((rate) => (
              <button
                key={rate.value}
                onClick={() => {
                  audioService.playButtonClickSound();
                  onUpdateSettings({ speechRate: rate.value });
                  audioService.speakVerb('Example verb pronunciation', rate.value);
                }}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  settings.speechRate === rate.value
                    ? 'bg-amber-500 text-slate-950 border-yellow-200 shadow-md font-extrabold'
                    : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                }`}
              >
                {rate.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dark / Light Theme Mode */}
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-white/15 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
              {settings.darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-white">Tema Visual</span>
              <span className="text-xs text-slate-400">
                {settings.darkMode ? 'Modo Oscuro Noche' : 'Modo Azul Degradado'}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              audioService.playButtonClickSound();
              onUpdateSettings({ darkMode: !settings.darkMode });
            }}
            className="py-1.5 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold border border-white/20 cursor-pointer"
          >
            {settings.darkMode ? 'Cambiar a Claro' : 'Cambiar a Oscuro'}
          </button>
        </div>

        {/* Mobile Phone Frame View Toggle */}
        <div className="hidden sm:flex bg-slate-900/80 p-4 rounded-2xl border border-white/15 items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
              {settings.mobileFrame ? <Smartphone className="w-5 h-5" /> : <Monitor className="w-5 h-5" />}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-white">Marco de Teléfono Móvil</span>
              <span className="text-xs text-slate-400">Simula la apariencia de app Android</span>
            </div>
          </div>

          <button
            onClick={() => {
              audioService.playButtonClickSound();
              onUpdateSettings({ mobileFrame: !settings.mobileFrame });
            }}
            className="py-1.5 px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold border border-white/20 cursor-pointer"
          >
            {settings.mobileFrame ? 'Pantalla Ancha' : 'Vista Celular'}
          </button>
        </div>

      </div>

      {/* Back to Menu */}
      <button
        onClick={() => {
          audioService.playButtonClickSound();
          onNavigate('menu');
        }}
        className="w-full py-3 px-6 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-base shadow-md border border-white/20 transition-all cursor-pointer flex items-center justify-center gap-2 mt-3"
      >
        <Home className="w-5 h-5 text-indigo-200" />
        <span>🏠 Volver al Menú</span>
      </button>

    </div>
  );
};

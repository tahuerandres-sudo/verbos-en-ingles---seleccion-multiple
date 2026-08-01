import { GameSession, AppSettings } from '../types';

const HIGH_SCORES_KEY = 'evg_high_scores_v1';
const SETTINGS_KEY = 'evg_settings_v1';

const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  speechRate: 0.9,
  darkMode: false,
  mobileFrame: true
};

export class StorageService {
  public static getSettings(): AppSettings {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS;
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  public static saveSettings(settings: AppSettings): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  }

  public static getGameSessions(): GameSession[] {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(HIGH_SCORES_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  public static saveGameSession(session: GameSession): void {
    if (typeof window === 'undefined') return;
    try {
      const sessions = this.getGameSessions();
      sessions.unshift(session);
      // Keep top 50 sessions max
      const trimmed = sessions.slice(0, 50);
      localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(trimmed));
    } catch (e) {
      console.error('Failed to save game session:', e);
    }
  }

  public static getHighScore(): number {
    const sessions = this.getGameSessions();
    if (sessions.length === 0) return 0;
    return Math.max(...sessions.map(s => s.totalScore));
  }

  public static clearHistory(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(HIGH_SCORES_KEY);
  }
}

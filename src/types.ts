export interface Verb {
  id: string;
  english: string;
  spanish: string;
  example: string;
  translation: string;
  explanation: string;
  pronunciation?: string;
  category?: 'common' | 'intermediate' | 'advanced';
}

export interface QuestionOption {
  id: string;
  spanish: string;
  isCorrect: boolean;
}

export interface Question {
  verb: Verb;
  options: QuestionOption[];
}

export interface UserAnswer {
  questionNumber: number;
  verb: Verb;
  selectedOption: string | null; // Spanish string selected, or null if time's up
  correctOption: string;
  isCorrect: boolean;
  timeSpentSeconds: number; // 0 to 15
  starsEarned: number; // 0 to 3
  pointsEarned: number; // 0, 10, 20, 30
  status: 'correct' | 'incorrect' | 'timeout';
}

export interface GameSession {
  id: string;
  date: string;
  answers: UserAnswer[];
  totalScore: number;
  totalStars: number;
  correctCount: number;
  incorrectCount: number;
  timeoutCount: number;
  accuracyPercentage: number;
  avgTimeSeconds: number;
}

export interface AppSettings {
  soundEnabled: boolean;
  speechRate: number; // 0.8 to 1.2
  darkMode: boolean;
  mobileFrame: boolean;
}

export type ScreenState = 'menu' | 'game' | 'results' | 'review' | 'flashcards' | 'highscores' | 'settings';

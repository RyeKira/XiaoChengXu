export interface WordList {
  id: string;
  name: string;
  description: string;
  level: string;
}

export interface Word {
  id: string;
  text: string;
  phonetic: string;
  audioUrl?: string;
}

export interface Sense {
  id: string;
  wordId: string;
  meaning: string;
  partOfSpeech: string;
  difficulty: number;
}

export interface ContextCard {
  id: string;
  senseId: string;
  type: 'sentence' | 'dialogue' | 'comic';
  content: string;
  translation: string;
  source: 'system' | 'user';
}

export interface UserSenseState {
  senseId: string;
  familiarity: number; // 0-5
  reviewCount: number;
  lastReviewedAt: number;
  nextReviewAt: number;
  intervalDays: number;
}

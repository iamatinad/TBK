export enum AppSection {
  HERO = 'HERO',
  AGENDA = 'AGENDA',
  ICEBREAKER = 'ICEBREAKER',
  GAMES = 'GAMES',
  DISCUSSION = 'DISCUSSION',
  GALLERY = 'GALLERY'
}

export interface AgendaItem {
  time?: string;
  title: string;
  description?: string;
  icon?: string;
}

export interface TongueTwister {
  id: number;
  text: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export type QuestionCategory = 'personal' | 'wildcard' | 'action' | 'spiritual';

export interface SpinOption {
  id: string;
  label: string;
  color: string;
  type: 'static' | 'gemini';
  category?: QuestionCategory;
}
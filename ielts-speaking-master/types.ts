export interface VocabRow {
  prompt: string;
  focus: string; // 5W1H
  items: string[];
}

export interface Topic {
  id: number;
  category: string;
  title: string;
  cueCard: string;
  vocabMatrix: VocabRow[];
  samples: string[];
}

export type NoteState = Record<string, string>;

export enum PracticeState {
  IDLE = 'IDLE',
  PREPARING = 'PREPARING', // 1 minute
  RECORDING = 'RECORDING', // 4 minutes
  FINISHED = 'FINISHED'
}
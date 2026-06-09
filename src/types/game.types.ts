export type GameState = 'START' | 'PLAYING' | 'GAMEOVER';

export interface Question {
  id: string;
  text: string;
  codeSnippet?: string;
  options: string[];
  correctAnswerIndex: number;
  hint: string;
  imagePlaceholder?: string;
}

export interface Lifelines {
  fiftyFifty: boolean; // true if available
  askAudience: boolean;
  hint: boolean;
  changeQuestion: boolean;
}

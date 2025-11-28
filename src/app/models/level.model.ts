export interface Level {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  content: string;
  hasGame: boolean;
}

export interface Progress {
  maxUnlocked: number;
}


export type ToolType = 'HOME' | 'VIDEO' | 'IMAGE' | 'VOICE' | 'CHAT';

export interface Tool {
  id: ToolType;
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

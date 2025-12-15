export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: number;
  isError?: boolean;
}

export interface ChatResponse {
  answer?: string;
  response?: string;
  reply?: string;
  error?: string;
  // Handle flexible keys since the curl didn't specify the exact response key
  [key: string]: any;
}
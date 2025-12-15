import { ChatResponse } from '../types';

export const sendMessageToBackend = async (question: string): Promise<string> => {
  try {
    const response = await fetch('http://127.0.0.1:8000/chat', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
    }

    const data: ChatResponse = await response.json();

    // RAG backends typically return 'answer', 'result', or 'response'. 
    // We check common keys.
    if (data.answer) return data.answer;
    if (data.response) return data.response;
    if (data.reply) return data.reply;
    if (data.result) return data.result;

    // Fallback if structure is unknown but JSON is valid
    return JSON.stringify(data);
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
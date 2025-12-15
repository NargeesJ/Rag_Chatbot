import React from 'react';
import { Message } from '../types';
import { useTextToSpeech } from '../hooks/useTextToSpeech';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  const { speak, isSpeaking, stop } = useTextToSpeech();

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(message.text);
    }
  };

  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-5 py-3 shadow-sm relative group ${
          isUser 
            ? 'bg-teal-600 text-white rounded-br-none' 
            : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
        } ${message.isError ? 'bg-red-50 border-red-200 text-red-600' : ''}`}
      >
        <div className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">
          {message.text}
        </div>
        
        {/* Timestamp & Actions */}
        <div className={`flex items-center gap-2 mt-1 text-[10px] opacity-70 ${isUser ? 'justify-end text-teal-100' : 'justify-start text-gray-400'}`}>
           <span>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          
          {!isUser && !message.isError && (
            <button 
              onClick={handleSpeak}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
              title="Read aloud"
            >
              {isSpeaking ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-teal-600 animate-pulse">
                  <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
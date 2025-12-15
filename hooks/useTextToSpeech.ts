import { useState, useEffect, useCallback } from 'react';

export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [banglaVoice, setBanglaVoice] = useState<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      
      // Try to find a specific Bangla voice, otherwise fallback to any matching 'bn'
      const bnVoice = availableVoices.find(v => v.lang === 'bn-BD' || v.lang === 'bn-IN') 
                   || availableVoices.find(v => v.lang.includes('bn'));
      setBanglaVoice(bnVoice || null);
    };

    loadVoices();
    
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const speak = useCallback((text: string) => {
    if (!text) return;

    // Cancel any current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    if (banglaVoice) {
      utterance.voice = banglaVoice;
    }
    
    // Explicitly set lang just in case voice isn't perfect, 
    // though the voice object usually dictates the accent.
    utterance.lang = 'bn-BD'; 
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (e) => {
        console.error("TTS Error:", e);
        setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [banglaVoice]);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return { speak, stop, isSpeaking, hasVoiceSupport: !!banglaVoice || voices.length > 0 };
};
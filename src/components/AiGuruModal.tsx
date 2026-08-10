import React, { useState, useEffect } from 'react';
import { X, Sparkles, Send, Bot, User, Volume2, HelpCircle } from 'lucide-react';
import { GradeLevel } from '../types';

interface AiGuruModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedGrade: GradeLevel;
  initialTopic?: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'guru';
  text: string;
  time: string;
}

export const AiGuruModal: React.FC<AiGuruModalProps> = ({
  isOpen,
  onClose,
  selectedGrade,
  initialTopic,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'guru',
      text: `नमस्कार! मी तुमचा मराठी गुरु आहे. इयत्ता ${selectedGrade} मराठी साहित्य, व्याकरण, समास किंवा प्रयोगाबद्दल काहीही प्रश्न विचारा!`,
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      handleSendMessage(`कृपया मला "${initialTopic}" या घटकाची थोडक्यात उजळणी व उदाहरणे सांगा.`);
    }
  }, [initialTopic]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          grade: selectedGrade === 'Class 10' ? 10 : 9,
          topic: initialTopic || 'General Marathi'
        })
      });

      const data = await response.json();

      const guruMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'guru',
        text: data.reply || 'क्षमस्व, उत्तर मिळण्यात अडचण आली.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, guruMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'guru',
          text: 'क्षमस्व, शिक्षकांशी संपर्क साधण्यात त्रुटी आली. कृपया तुमचा प्रश्न पुन्हा विचारा.',
          time: 'Now'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'mr-IN';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const quickPrompts = [
    'कर्मणी आणि भावे प्रयोगात काय फरक आहे?',
    'द्वंद्व समासाचे प्रकार उदाहरणासह सांगा.',
    'अंकिला मी दास तुझा या अभंगाचा मुख्य संदेश काय आहे?',
    'औपचारिक पत्रलेखनाचा आराखडा दाखवा.'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-amber-500/30 rounded-2xl w-full max-w-2xl h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold shadow-md">
              <Sparkles className="w-5 h-5 fill-slate-950" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-white text-base">मराठी गुरु (AI Tutor)</h3>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-semibold">
                  {selectedGrade} SSC
                </span>
              </div>
              <p className="text-xs text-slate-400">Maharashtra Board Doubt Solver & Assistant</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Prompts Bar */}
        <div className="bg-slate-950/60 p-2 border-b border-slate-800/80 flex items-center space-x-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold text-slate-400 shrink-0 pl-2">Quick Questions:</span>
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-xs rounded-lg whitespace-nowrap transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Messages List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start space-x-2.5 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'guru' && (
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                  म
                </div>
              )}

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none shadow-md'
                    : 'bg-slate-800 border border-slate-700 text-slate-100 rounded-tl-none shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-1 border-b border-black/10 dark:border-white/10 pb-1">
                  <span className="text-[10px] opacity-75 font-semibold">
                    {msg.sender === 'user' ? 'You' : 'मराठी गुरु (AI Guru)'}
                  </span>
                  {msg.sender === 'guru' && (
                    <button
                      onClick={() => speakText(msg.text)}
                      className="text-amber-400 hover:text-amber-300 p-1"
                      title="Listen Answer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <p className="font-serif">{msg.text}</p>
                <span className="text-[10px] opacity-60 block text-right mt-1">{msg.time}</span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-2 text-slate-400 text-xs p-2">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              <span>मराठी गुरु उत्तर तयार करत आहेत...</span>
            </div>
          )}
        </div>

        {/* Footer Input Bar */}
        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="मराठी प्रश्न विचारा... (उदा. कर्मणी प्रयोगाचे नियम सांगा)"
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputText.trim()}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold p-3 rounded-xl transition-all disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

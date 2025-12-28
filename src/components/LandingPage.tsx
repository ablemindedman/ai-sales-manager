
import React, { useState, useEffect, useRef } from 'react';
import { chatWithSalesManager } from '../services/geminiService';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'ai' | 'user', text: string}[]>([
    { role: 'ai', text: "Hello! I'm your AI Sales Manager. Ready to put your business growth on autopilot?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue("");
    setIsTyping(true);

    try {
      const response = await chatWithSalesManager(userMsg);
      setMessages(prev => [...prev, { role: 'ai', text: response || "I'm here to help!" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: "I'm a bit overwhelmed with leads right now, but I can still help you get started!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="relative">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-40 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <i className="fas fa-robot text-white text-xl"></i>
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">AI Sales Manager</span>
          </div>
          <button 
            onClick={onStart}
            className="bg-blue-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all text-sm md:text-base"
          >
            Start Now Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold mb-6 animate-bounce">
            Africa's #1 WhatsApp AI Tool
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Supercharge Your Sales <br /><span className="text-blue-600">On Autopilot.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Transform everyday WhatsApp chats into automated, revenue-generating opportunities for your business — without complexity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onStart}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg shadow-blue-200 hover:scale-105 transition-all"
            >
              Set Up My AI Sales Staff
            </button>
            <button 
              onClick={() => setChatOpen(true)}
              className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 transition-all"
            >
              See How It Works
            </button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-6 opacity-60 grayscale">
            <span className="font-medium text-sm italic">Trusted by 500+ local artisans & pros</span>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-6">
              <i className="fab fa-whatsapp text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-4">WhatsApp Core</h3>
            <p className="text-gray-600">No dashboard fatigue. Your AI works right where your customers are. Friendly, natural, and efficient.</p>
          </div>
          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-6">
              <i className="fas fa-clock text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-4">24/7 Response</h3>
            <p className="text-gray-600">Never lose a lead to a late reply. Your AI responds instantly, day or night, in your business tone.</p>
          </div>
          <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-6">
              <i className="fas fa-chart-line text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-4">Automated Growth</h3>
            <p className="text-gray-600">The AI qualifies leads and follows up automatically until they pay. It’s a sales machine in your pocket.</p>
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="py-20 px-4 bg-blue-600 text-white overflow-hidden relative">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">“I hired an AI employee, and my sales tripled in 2 weeks.”</h2>
          <div className="flex items-center justify-center gap-4">
            <img src="https://picsum.photos/seed/africa1/100/100" className="w-16 h-16 rounded-full border-4 border-blue-400" alt="User" />
            <div className="text-left">
              <p className="font-bold text-lg">Fatima B.</p>
              <p className="text-blue-100 italic">Boutique Owner, Lagos</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/2 -translate-y-1/2">
           <i className="fab fa-whatsapp text-[300px]"></i>
        </div>
      </section>

      {/* Chat Widget */}
      <div className={`fixed bottom-6 right-6 z-50 transition-all duration-300 transform ${chatOpen ? 'scale-100' : 'scale-0'}`}>
        <div className="bg-white w-[350px] md:w-[400px] h-[500px] rounded-2xl shadow-2xl flex flex-col border border-gray-100">
          <div className="bg-blue-600 p-4 rounded-t-2xl flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <i className="fas fa-robot"></i>
              </div>
              <div>
                <p className="font-bold text-sm">AI Sales Manager</p>
                <p className="text-xs text-blue-100">Active now</p>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} className="hover:bg-white/20 p-2 rounded-lg transition-all">
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-gray-800 shadow-sm rounded-tl-none border border-gray-100'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 text-xs text-gray-400">
                  AI is typing...
                </div>
              </div>
            )}
          </div>
          <div className="p-4 border-t border-gray-100 bg-white rounded-b-2xl">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me how I can help..."
                className="flex-1 bg-gray-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-blue-600"
              />
              <button onClick={handleSendMessage} className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-all">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {!chatOpen && (
        <button 
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white w-16 h-16 rounded-full shadow-xl flex items-center justify-center hover:scale-110 transition-all z-40 group"
        >
          <i className="fas fa-comment-dots text-2xl group-hover:rotate-12"></i>
          <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap">
            Chat with AI Manager
          </span>
        </button>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-6 text-white">
            <i className="fas fa-robot text-2xl"></i>
            <span className="font-bold text-xl">AI Sales Manager</span>
          </div>
          <p className="mb-8">Built for the future of African enterprise.</p>
          <div className="flex justify-center gap-8 mb-8">
            <a href="#" className="hover:text-white transition-all">Terms</a>
            <a href="#" className="hover:text-white transition-all">Privacy</a>
            <a href="#" className="hover:text-white transition-all">Contact</a>
          </div>
          <p className="text-sm">© 2024 AI Sales Manager. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

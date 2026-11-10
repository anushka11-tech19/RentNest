import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Bot, ArrowRight, User, ShoppingBag, Calendar, Tag } from 'lucide-react';
import { RentalProduct } from '../types/rental';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  suggestedProduct?: RentalProduct;
}

interface ChatbotProps {
  products: RentalProduct[];
  onOpenRentModal: (product: RentalProduct) => void;
  onOpenCalendar: (product?: RentalProduct) => void;
}

export const Chatbot: React.FC<ChatbotProps> = ({ products, onOpenRentModal, onOpenCalendar }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'bot',
      text: "Hey! 👋 I'm **NestBot**, your AI campus concierge. Looking for an engineering calculator for mid-sems, a kettle for midnight chai, or want to check rental dates on the calendar? Ask me anything!",
      timestamp: 'Just now'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const QUICK_PROMPTS = [
    'Gear for Mid-Sem Exams',
    'Best hostel kettle for Maggi',
    'How does rental calendar discount work?',
    'Any active student coupons?'
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      const data = await response.json();
      const botReply = data.reply || "I'm having trouble connecting right now, but feel free to browse our products or use our Rental Calendar!";

      // Match products to offer interactive quick-rent button
      const lower = text.toLowerCase();
      let matchedProd: RentalProduct | undefined;
      if (lower.includes('calc') || lower.includes('math') || lower.includes('exam')) {
        matchedProd = products.find((p) => p.id === 'prod-calc-01');
      } else if (lower.includes('kettle') || lower.includes('tea') || lower.includes('coffee')) {
        matchedProd = products.find((p) => p.id === 'prod-kettle-02');
      } else if (lower.includes('lamp') || lower.includes('light')) {
        matchedProd = products.find((p) => p.id === 'prod-lamp-03');
      } else if (lower.includes('headphone') || lower.includes('noise')) {
        matchedProd = products.find((p) => p.id === 'prod-headphones-04');
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedProduct: matchedProd
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: "I'm here! Check out our student rental calendar to pick your dates with up to 30% long-stay discounts, or use coupon code **CAMPUS20** for 20% off!",
          timestamp: 'Just now'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#0E382B] text-white shadow-2xl shadow-[#0E382B]/30 border-2 border-[#34D399] transition-all"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-[#A7F3D0]" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
            </span>
          </div>
          <span className="text-xs font-black tracking-tight hidden sm:inline text-[#A7F3D0]">
            Ask NestBot AI
          </span>
        </motion.button>
      </div>

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-22 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[550px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-[#DCD5C8] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-[#0E382B] text-white flex items-center justify-between border-b border-[#1C5E47]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#1C5E47] text-[#A7F3D0] flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold flex items-center gap-1.5 text-white">
                    <span>NestBot</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-[#34D399]/20 text-[#34D399]">
                      AI Campus Assistant
                    </span>
                  </h3>
                  <p className="text-[10px] text-[#A7F3D0]">Always online · Live Student Concierge</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Action Top Strip */}
            <div className="px-3 py-2 bg-[#FAF7F2] border-b border-[#E8E1D5] flex items-center justify-between text-[11px]">
              <button
                type="button"
                onClick={() => onOpenCalendar()}
                className="flex items-center gap-1 text-[#059669] font-bold hover:underline"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Open Rental Calendar</span>
              </button>
              <span className="text-[#647971]">Coupon: <strong className="text-[#0E382B]">CAMPUS20</strong></span>
            </div>

            {/* Message Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FAF8F5]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#0E382B] text-white rounded-br-none'
                        : 'bg-white text-[#14221D] border border-[#E5DFD4] shadow-xs rounded-bl-none'
                    }`}
                  >
                    <div className="whitespace-pre-line">{msg.text}</div>

                    {/* Interactive product recommendation pill */}
                    {msg.suggestedProduct && (
                      <div className="mt-2.5 pt-2 border-t border-[#EAE4D8] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 truncate">
                          <img
                            src={msg.suggestedProduct.image}
                            alt=""
                            className="w-7 h-7 rounded-lg object-cover"
                          />
                          <span className="font-bold text-[#0E382B] truncate text-[11px]">
                            {msg.suggestedProduct.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setIsOpen(false);
                            onOpenRentModal(msg.suggestedProduct!);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#0E382B] text-[#A7F3D0] font-bold text-[10px] shrink-0 hover:bg-[#144A39]"
                        >
                          Rent ₹{msg.suggestedProduct.dailyPrice}/d
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] text-[#869990] mt-1 px-1">{msg.timestamp}</span>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 p-2.5 bg-white border border-[#E5DFD4] rounded-2xl w-24">
                  <span className="w-1.5 h-1.5 bg-[#059669] rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-[#059669] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-[#059669] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions */}
            <div className="p-2 bg-white border-t border-[#EDE7DC] flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSendMessage(prompt)}
                  className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#EFEAE0] text-[#374C43] text-[11px] font-semibold border border-[#E5DFD4] whitespace-nowrap shrink-0 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white border-t border-[#E8E1D5] flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask NestBot about gear, prices or dates..."
                className="flex-1 text-xs bg-[#FAF7F2] border border-[#DDD5C7] rounded-xl px-3 py-2 text-[#0E382B] outline-none focus:ring-2 focus:ring-[#10B981]"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="p-2 rounded-xl bg-[#0E382B] text-[#A7F3D0] hover:bg-[#144A39] transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

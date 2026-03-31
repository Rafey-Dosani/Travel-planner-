import { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi there! I am your Planora AI Travel Assistant. How can I help you plan your next adventure today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ history: messages, message: input })
      });
      const result = await response.json();
      if (result.success) {
         setMessages([...newMessages, { role: 'assistant', content: result.reply }]);
      } else {
         setMessages([...newMessages, { role: 'assistant', content: "Sorry, I encountered an error connecting to my brain." }]);
      }
    } catch {
       setMessages([...newMessages, { role: 'assistant', content: "Network error. Make sure the backend server is running." }]);
    } finally {
       setIsTyping(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 h-[calc(100vh-4rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
          Travel <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Assistant</span>
          <Sparkles className="h-6 w-6 text-teal-500" />
        </h1>
        <p className="text-gray-600 mt-1">Ask questions, refine your itinerary, or get quick tips.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex-grow flex flex-col overflow-hidden">
        {/* Chat Messages Area */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6 bg-gray-50/30">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center border border-blue-200 shrink-0 shadow-sm">
                  <Bot className="h-5 w-5 text-blue-600" />
                </div>
              )}
              
              <div className={`max-w-[75%] rounded-2xl p-4 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-gradient-to-br from-blue-600 to-blue-500 text-white rounded-tr-sm' 
                  : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
              }`}>
                <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>

              {msg.role === 'user' && (
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 shrink-0 shadow-sm">
                  <User className="h-5 w-5 text-gray-500" />
                </div>
              )}
            </div>
          ))}
          {isTyping && (
             <div className="flex gap-4 justify-start">
               <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center border border-blue-200 shrink-0 shadow-sm">
                  <Bot className="h-5 w-5 text-blue-600 animate-pulse" />
                </div>
                <div className="bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-tl-sm p-4 shadow-sm flex items-center gap-1">
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
             </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-gray-100">
          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything (e.g., 'Best places to visit in winter')..."
              className="w-full pl-6 pr-16 py-4 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all shadow-inner text-gray-900"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="absolute right-2 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <Send className="h-5 w-5 flex-shrink-0 -ml-0.5 mt-0.5" />
            </button>
          </form>
          <div className="text-center mt-3 text-xs font-medium text-gray-400">
            Planora AI can make mistakes. Consider verifying important information.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;

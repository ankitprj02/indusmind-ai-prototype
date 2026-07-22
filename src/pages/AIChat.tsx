import React, { useState } from 'react';
import { Send, Bot, User, Paperclip, AlertCircle, FileText, Search, CheckCircle } from 'lucide-react';

export default function AIChat() {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      role: 'bot', 
      content: 'Hello. I am the IndusMind AI Assistant. I have access to your facility\'s manuals, compliance reports, and real-time asset data. How can I help you today?' 
    },
    { 
      id: 2, 
      role: 'user', 
      content: 'What is the standard operating procedure for a pressure drop in Compressor B?' 
    },
    { 
      id: 3, 
      role: 'bot', 
      content: 'Based on the maintenance guidelines, if you experience a pressure drop below 85 PSI, you should immediately:\n\n1. Check the inlet valve for blockages.\n2. Verify the seal oil differential pressure.\n3. If pressure does not stabilize within 5 minutes, initiate a controlled shutdown.',
      citations: ['Compressor_B_Maintenance_Manual_v3.pdf - Section 4.2'],
      confidence: 98
    }
  ]);
  const [input, setInput] = useState('');

  const documents = [
    { id: 1, name: 'Turbine_A42_Maintenance_Manual_v2.pdf', type: 'Manual' },
    { id: 2, name: 'Safety_Compliance_Q3_2025.pdf', type: 'Compliance' },
    { id: 3, name: 'Compressor_B_Maintenance_Manual_v3.pdf', type: 'Manual' },
    { id: 4, name: 'Plant_Evacuation_Routes.pdf', type: 'Safety' },
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, { id: Date.now(), role: 'user', content: input }]);
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'bot', 
        content: 'To resolve this, refer to the safety guidelines. Ensure the main breaker is locked out before opening the access panel.',
        citations: ['Safety_Compliance_Q3_2025.pdf - Page 14'],
        confidence: 92
      }]);
    }, 1000);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-industrial-900">AI Knowledge Assistant</h1>
        <p className="text-industrial-500 mt-1">Query documents and get accurate answers with citations.</p>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* LEFT: Conversation Area */}
        <div className="flex-1 flex flex-col bg-white border border-industrial-200 rounded-xl shadow-sm overflow-hidden">
          
          {/* Top: Search Box */}
          <div className="bg-industrial-50 p-4 border-b border-industrial-200 flex items-center justify-between gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-industrial-400" />
              </div>
              <input 
                type="text" 
                placeholder="Search conversation history..." 
                className="w-full bg-white border border-industrial-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-green-600 bg-green-50 px-3 py-2 rounded-lg border border-green-100">
              <CheckCircle size={14} />
              Model Active
            </div>
          </div>

          {/* Middle: Conversation */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-industrial-50/30">
            {messages.map(msg => (
              <div key={msg.id} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
                  msg.role === 'user' ? 'bg-industrial-200 text-industrial-600' : 'bg-primary text-white shadow-md'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className={`p-4 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white rounded-tr-sm shadow-sm' 
                      : 'bg-white border border-industrial-200 text-industrial-800 rounded-tl-sm shadow-sm'
                  }`}>
                    <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</div>
                  </div>

                  {/* Citations & Confidence Score */}
                  {msg.role === 'bot' && msg.citations && (
                    <div className="flex flex-col gap-2 mt-1">
                      {msg.citations.map((cite, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-blue-700 bg-blue-50 border border-blue-100 p-2 rounded-lg w-fit shadow-sm">
                          <FileText size={14} className="mt-0.5 flex-shrink-0 text-blue-500" />
                          <div>
                            <span className="font-semibold">Citation:</span> {cite}
                          </div>
                        </div>
                      ))}
                      {msg.confidence && (
                        <div className="flex items-center gap-1.5 text-xs text-green-700 font-medium ml-1 mt-1">
                          <AlertCircle size={14} className="text-green-600" />
                          AI Confidence Score: {msg.confidence}%
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom: Input Box */}
          <div className="p-4 bg-white border-t border-industrial-200">
            <form onSubmit={handleSend} className="relative flex items-end gap-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none pb-2.5">
                  <Paperclip size={18} className="text-industrial-400" />
                </div>
                <textarea 
                  className="w-full bg-industrial-50 border border-industrial-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none overflow-hidden h-[46px]"
                  placeholder="Ask a question based on your uploaded documents..."
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend(e);
                    }
                  }}
                />
              </div>
              <button 
                type="submit" 
                className={`p-3 rounded-xl flex items-center justify-center transition-all ${
                  input.trim() ? 'bg-primary text-white hover:bg-primary-dark shadow-md' : 'bg-industrial-100 text-industrial-400 cursor-not-allowed'
                }`}
              >
                <Send size={18} className={input.trim() ? 'translate-x-0.5' : ''} />
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT: Uploaded Documents */}
        <div className="w-80 bg-white border border-industrial-200 rounded-xl shadow-sm flex flex-col hidden lg:flex">
          <div className="p-4 border-b border-industrial-200 bg-industrial-50 flex items-center justify-between">
            <h3 className="font-bold text-industrial-900 flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              Indexed Documents
            </h3>
            <span className="bg-industrial-200 text-industrial-700 text-xs px-2 py-1 rounded-full font-bold">
              {documents.length}
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {documents.map(doc => (
              <div key={doc.id} className="p-3 border border-industrial-100 rounded-lg hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-pointer group">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    <FileText size={16} className={
                      doc.type === 'Manual' ? 'text-blue-500' :
                      doc.type === 'Compliance' ? 'text-teal-500' : 'text-purple-500'
                    } />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-industrial-800 break-words group-hover:text-primary transition-colors leading-tight">
                      {doc.name}
                    </p>
                    <p className="text-[10px] text-industrial-500 mt-1 uppercase font-semibold tracking-wider">
                      {doc.type}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            <button className="w-full mt-4 border-2 border-dashed border-industrial-200 rounded-lg p-4 text-center text-sm font-medium text-industrial-500 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all">
              + Upload More Documents
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

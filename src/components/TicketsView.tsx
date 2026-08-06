import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  User, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  Bot
} from 'lucide-react';
import { Ticket } from '../types';

interface TicketsViewProps {
  tickets: Ticket[];
  onResolveTicket: (id: string) => void;
}

export const TicketsView: React.FC<TicketsViewProps> = ({ tickets, onResolveTicket }) => {
  const [activeTicket, setActiveTicket] = useState<Ticket>(tickets[0]);
  const [replyText, setReplyText] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'contact', text: activeTicket.lastMessage, time: activeTicket.timeAgo },
    { sender: 'agent', text: 'Olá! Sou o atendente virtual Nexus. Como posso te auxiliar hoje?', time: 'Há 3 min' }
  ]);

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text: replyText, time: 'Agora' }]);
    setReplyText('');
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col md:flex-row gap-6 animate-in fade-in duration-200">
      {/* Left List Pane */}
      <div className="w-full md:w-80 rounded-3xl bg-slate-900 border border-slate-800 p-4 space-y-3 flex flex-col shrink-0">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-cyan-400" />
            <span>Tickets WhatsApp</span>
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            {tickets.length} Ativos
          </span>
        </div>

        <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
          {tickets.map((tck) => (
            <button
              key={tck.id}
              onClick={() => {
                setActiveTicket(tck);
                setMessages([
                  { sender: 'contact', text: tck.lastMessage, time: tck.timeAgo },
                  { sender: 'agent', text: 'Olá! Como posso ajudar?', time: 'Há 2 min' }
                ]);
              }}
              className={`w-full text-left p-3 rounded-2xl border transition-all ${
                activeTicket.id === tck.id
                  ? 'bg-cyan-500/10 border-cyan-500/40 text-slate-100'
                  : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold truncate">{tck.contactName}</span>
                <span className="text-[10px] font-mono text-slate-500">{tck.timeAgo}</span>
              </div>
              <p className="text-[11px] truncate text-slate-400">{tck.lastMessage}</p>
              <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-900 text-[10px] font-mono">
                <span className="text-cyan-400">{tck.assignedAgent}</span>
                {tck.unreadCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-cyan-500 text-slate-950 font-bold">
                    {tck.unreadCount}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Ticket Chat Pane */}
      <div className="flex-1 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-100">{activeTicket.contactName}</h3>
            <p className="text-[11px] text-slate-400 font-mono">{activeTicket.contactPhone} • Atribuído: {activeTicket.assignedAgent}</p>
          </div>

          <button
            onClick={() => onResolveTicket(activeTicket.id)}
            className="px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium flex items-center gap-1.5 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Concluir Ticket</span>
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-md p-3.5 rounded-2xl text-xs ${
                  m.sender === 'user'
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-950 border border-slate-800 text-slate-200'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[9px] font-mono text-slate-500 mt-1">{m.time}</span>
            </div>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSendReply} className="p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-3">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Responder diretamente no WhatsApp do cliente..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            <span>Enviar</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};

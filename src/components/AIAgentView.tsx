import React, { useState } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Zap, 
  User, 
  RotateCcw, 
  CheckCircle2, 
  ArrowRight,
  Code2,
  Cpu,
  Sliders,
  FileSpreadsheet
} from 'lucide-react';
import { AgentMessage } from '../types';

interface AIAgentViewProps {
  messages: AgentMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  onClearChat: () => void;
}

export const AIAgentView: React.FC<AIAgentViewProps> = ({
  messages,
  onSendMessage,
  isLoading,
  onClearChat
}) => {
  const [inputText, setInputText] = useState('');

  const quickPrompts = [
    'Criar Campanha de Black Friday',
    'Importar 3.000 Contatos da Planilha',
    'Otimizar Velocidade da Fila',
    'Gerar Copies de Carrinho Abandonado',
    'Analisar Taxa de Resposta das Conexões'
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col lg:flex-row gap-6 animate-in fade-in duration-200">
      {/* Left / Center Pane: Main Chat Area */}
      <div className="flex-1 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Bot className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100">Agente Copiloto NEXUS IA</h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Gemini 3.6 Flash
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">Automação inteligente & Orquestração em linguagem natural</p>
            </div>
          </div>

          <button
            onClick={onClearChat}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Limpar Histórico</span>
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'agent' && (
                <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 shrink-0 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
              )}

              <div
                className={`max-w-xl rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg'
                    : 'bg-slate-950 border border-slate-800 text-slate-200'
                }`}
              >
                <div className="whitespace-pre-line font-sans">{msg.text}</div>

                {/* Render Executed Actions if present */}
                {msg.executedActions && msg.executedActions.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">Ações Executadas no Sistema:</span>
                    {msg.executedActions.map((act, i) => (
                      <div
                        key={i}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-[11px] font-mono"
                      >
                        <span className="text-cyan-400 font-medium">{act.action}</span>
                        <span className="text-slate-400">{act.target}</span>
                        <span className="text-emerald-400 font-bold">✓ {act.status}</span>
                      </div>
                    ))}
                  </div>
                )}

                <span className="text-[9px] font-mono text-slate-400 block mt-2 text-right opacity-75">
                  {msg.timestamp}
                </span>
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-cyan-600/20 border border-cyan-500/30 shrink-0 flex items-center justify-center">
                  <User className="w-4 h-4 text-cyan-400" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-400 font-mono flex items-center gap-2">
                <span>Processando solicitação com Gemini AI Engine...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestions Chips */}
        <div className="p-3 bg-slate-950/40 border-t border-slate-800/80 overflow-x-auto">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase shrink-0">Sugestões:</span>
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => onSendMessage(prompt)}
                className="px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-purple-900/30 border border-slate-700 hover:border-purple-500/40 text-slate-300 text-[11px] whitespace-nowrap transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-[#020617]/80 border-t border-white/5 flex items-center gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Peça ao Agente: 'Criar campanha...', 'Otimizar disparos...', 'Gerar copy PIX'..."
            className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500/60 font-sans"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-medium text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all"
          >
            <span>Enviar</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Right Sidebar Inspector Pane */}
      <div className="w-full lg:w-80 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-6 space-y-5 overflow-y-auto shrink-0 custom-scrollbar">
        <div>
          <h4 className="text-xs font-mono font-bold uppercase text-purple-300 tracking-widest">
            Painel de Ações do Agente
          </h4>
          <p className="text-[11px] text-slate-400 mt-1">
            O Copiloto possui acesso de leitura e escrita para disparar fluxos no sistema.
          </p>
        </div>

        {/* Action Capabilities Cards */}
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1 hover:border-white/20 transition-all">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Criação de Campanhas</span>
            </div>
            <p className="text-[11px] text-slate-400">Gera títulos, define listas de transmissão e programa horário de disparo automaticamente.</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1 hover:border-white/20 transition-all">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>Ajuste de Velocidade</span>
            </div>
            <p className="text-[11px] text-slate-400">Controla o delay dinâmico da fila e distribui mensagens entre as conexões online.</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1 hover:border-white/20 transition-all">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
              <span>Segmentação de Contatos</span>
            </div>
            <p className="text-[11px] text-slate-400">Aplica tags inteligentes com base na resposta dos usuários no WhatsApp.</p>
          </div>
        </div>

        {/* Agent Telemetry Box */}
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-purple-500/20 space-y-2 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-purple-300 font-bold">Gemini RAG Engine</span>
            <span className="text-emerald-400">Online</span>
          </div>
          <div className="text-[11px] text-slate-400 font-mono space-y-1">
            <p>• Modelo: gemini-3.6-flash</p>
            <p>• Context Window: 1M Tokens</p>
            <p>• Latência Média: 420ms</p>
          </div>
        </div>
      </div>
    </div>
  );
};

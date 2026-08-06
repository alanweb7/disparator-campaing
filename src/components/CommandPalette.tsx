import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Send, 
  Bot, 
  Smartphone, 
  Users, 
  ListFilter, 
  Layers, 
  BarChart3, 
  X,
  PlusCircle,
  QrCode,
  FileSpreadsheet
} from 'lucide-react';
import { NavigationItem } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: NavigationItem) => void;
  onTriggerAction: (actionType: string) => void;
}

interface CommandActionItem {
  label: string;
  icon: React.ElementType;
  tab?: NavigationItem;
  action?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onTriggerAction
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const items: { category: string; actions: CommandActionItem[] }[] = [
    {
      category: 'Navegação Rápida',
      actions: [
        { label: 'Ir para Campanhas', icon: Send, tab: 'campaigns' },
        { label: 'Ir para Conexões WhatsApp', icon: Smartphone, tab: 'connections' },
        { label: 'Ir para Filas de Envio', icon: Layers, tab: 'queue' },
        { label: 'Ir para Agente Copiloto IA', icon: Bot, tab: 'ai_agent' },
        { label: 'Ir para CRM & Pipeline', icon: Users, tab: 'crm' },
        { label: 'Ir para Relatórios & Analytics', icon: BarChart3, tab: 'reports' }
      ]
    },
    {
      category: 'Ações Frequentes',
      actions: [
        { label: 'Criar Nova Campanha de Disparo', icon: PlusCircle, action: 'new_campaign' },
        { label: 'Conectar Novo WhatsApp via QR Code', icon: QrCode, action: 'connect_qr' },
        { label: 'Importar Lista de Contatos (CSV/Excel)', icon: FileSpreadsheet, action: 'import_contacts' }
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-20 p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between gap-3">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite um comando, buscar campanha, contato ou página..."
            autoFocus
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-4 custom-scrollbar">
          {items.map((group, idx) => {
            const filtered = group.actions.filter(a => a.label.toLowerCase().includes(query.toLowerCase()));
            if (filtered.length === 0) return null;
            return (
              <div key={idx}>
                <div className="px-3 py-1 text-[10px] font-mono uppercase text-slate-500">
                  {group.category}
                </div>
                <div className="space-y-1 mt-1">
                  {filtered.map((act, i) => {
                    const Icon = act.icon;
                    return (
                      <button
                        key={i}
                        onClick={() => {
                          if (act.tab) onNavigate(act.tab);
                          if (act.action) onTriggerAction(act.action);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-slate-300 hover:text-cyan-300 hover:bg-slate-800/80 transition-all group text-left"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
                          <span>{act.label}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-400">
                          Executar
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Pressione <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">ESC</kbd> para fechar</span>
          <span>NEXUS Command Palette v2.4</span>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { 
  Search, 
  Bell, 
  Sparkles, 
  Zap, 
  ChevronDown, 
  Building2, 
  ShieldCheck,
  Radio
} from 'lucide-react';
import { Company } from '../types';

interface HeaderProps {
  currentCompany: Company;
  companies: Company[];
  onSelectCompany: (company: Company) => void;
  onOpenCommandPalette: () => void;
  onNavigateToAgent: () => void;
  activeTabTitle: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentCompany,
  companies,
  onSelectCompany,
  onOpenCommandPalette,
  onNavigateToAgent,
  activeTabTitle
}) => {
  const [showCompanyDropdown, setShowCompanyDropdown] = React.useState(false);

  return (
    <header className="h-16 border-b border-white/5 bg-[#020617]/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Breadcrumbs & Page title */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
          <span className="text-slate-500">NEXUS</span>
          <span className="text-slate-700">/</span>
          <span className="text-cyan-400 font-medium uppercase tracking-widest">{activeTabTitle}</span>
        </div>
        
        {/* System Status Pill matching Immersive UI */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
          <span className="text-[11px] tracking-widest uppercase text-slate-300">Sistema: Online</span>
        </div>
      </div>

      {/* Center: Command Search Bar */}
      <div className="flex-1 max-w-md mx-6 hidden md:block">
        <button
          onClick={onOpenCommandPalette}
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-full bg-white/[0.03] border border-white/10 text-slate-400 text-xs hover:border-cyan-500/40 hover:text-slate-200 transition-all shadow-inner group"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            <span>Buscar campanha, contato, fila ou comando...</span>
          </div>
          <kbd className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-[10px] font-mono text-slate-300">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right: Actions, AI Copilot quick launcher & Profile */}
      <div className="flex items-center gap-3">
        {/* AI Agent Quick launcher button */}
        <button
          onClick={onNavigateToAgent}
          className="relative group flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 border border-cyan-400/40 text-cyan-300 text-xs font-medium transition-all shadow-[0_0_15px_rgba(34,211,238,0.25)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="hidden sm:inline">Copiloto IA</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
        </button>

        {/* Company Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowCompanyDropdown(!showCompanyDropdown)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-slate-200 hover:border-white/20 transition-all"
          >
            <Building2 className="w-3.5 h-3.5 text-cyan-400" />
            <span className="max-w-[120px] truncate font-medium">{currentCompany.name}</span>
            <ChevronDown className="w-3 h-3 text-slate-500" />
          </button>

          {showCompanyDropdown && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#090d1a] border border-white/10 shadow-2xl py-1 z-50 backdrop-blur-xl">
              <div className="px-3 py-2 border-b border-white/5 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                Alternar Empresa
              </div>
              {companies.map((comp) => (
                <button
                  key={comp.id}
                  onClick={() => {
                    onSelectCompany(comp);
                    setShowCompanyDropdown(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-white/5 transition-colors ${
                    comp.id === currentCompany.id ? 'bg-cyan-500/10 text-cyan-300 font-medium' : 'text-slate-300'
                  }`}
                >
                  <span className="truncate">{comp.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-400 font-mono">
                    {comp.plan.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-full bg-white/[0.04] border border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20 transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
        </button>

        {/* User profile avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-white/10">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-600 p-[1px] flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.3)]">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
              alt="Avatar"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

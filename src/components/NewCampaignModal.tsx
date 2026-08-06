import React, { useState } from 'react';
import { 
  Send, 
  X, 
  Sparkles, 
  CheckCircle2, 
  ListFilter, 
  Zap, 
  Smartphone,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { Campaign, List } from '../types';

interface NewCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  lists: List[];
  onCreateCampaign: (campaign: Omit<Campaign, 'id'>) => void;
}

export const NewCampaignModal: React.FC<NewCampaignModalProps> = ({
  isOpen,
  onClose,
  lists,
  onCreateCampaign
}) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('Campanha Oferta PIX VIP');
  const [type, setType] = useState<Campaign['type']>('Broadcast');
  const [selectedList, setSelectedList] = useState(lists[0]?.name || 'Base VIP');
  const [messageText, setMessageText] = useState('Olá {{nome}}, identificamos um cupom especial de 25% OFF para a {{empresa}}! Responda SIM para ativar no seu WhatsApp.');
  const [speed, setSpeed] = useState(400);

  if (!isOpen) return null;

  const handleFinish = () => {
    const listObj = lists.find(l => l.name === selectedList);
    const total = listObj ? listObj.contactCount : 10000;

    onCreateCampaign({
      name,
      status: 'running',
      type,
      listName: selectedList,
      totalContacts: total,
      sentCount: 0,
      deliveredCount: 0,
      readCount: 0,
      failedCount: 0,
      startedAt: new Date().toLocaleTimeString(),
      speedMsgPerMin: speed,
      progressPercent: 0
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-xl rounded-3xl bg-slate-900 border border-slate-800 p-6 space-y-5 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">Wizard de Disparo • Passo {step} de 3</span>
          <h3 className="text-xl font-bold text-slate-100">Criar Nova Campanha de WhatsApp</h3>
        </div>

        {/* Step 1: Info & List */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Nome Identificador da Campanha</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Tipo de Transmissão</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Broadcast', 'CRM Trigger', 'AI Automated'] as Campaign['type'][]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`py-2 rounded-xl text-xs font-mono border transition-all ${
                      type === t ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50' : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Selecione a Lista de Transmissão</label>
              <select
                value={selectedList}
                onChange={(e) => setSelectedList(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
              >
                {lists.map((l) => (
                  <option key={l.id} value={l.name}>
                    {l.name} ({l.contactCount.toLocaleString()} contatos)
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Template Message */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-mono text-slate-400">Mensagem da Campanha</label>
                <button
                  type="button"
                  onClick={() => setMessageText('🔥 ALERTA EXCLUSIVO {{nome}}: Seu cupom especial na {{empresa}} expira em 2 horas! Clique para resgatar no WhatsApp.')}
                  className="text-[10px] font-mono text-purple-400 hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  Gerar Copy Perfeita com IA
                </button>
              </div>
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="w-full h-32 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50 font-sans leading-relaxed"
              />
              <span className="text-[10px] font-mono text-slate-500 block mt-1">
                Variáveis disponíveis: &#123;&#123;nome&#125;&#125;, &#123;&#123;empresa&#125;&#125;, &#123;&#123;telefone&#125;&#125;
              </span>
            </div>
          </div>
        )}

        {/* Step 3: Speed & Confirmation */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Velocidade de Disparo dos Workers:</span>
                <span className="text-cyan-400 font-bold">{speed} msg/min</span>
              </div>
              <input
                type="range"
                min="100"
                max="1000"
                step="50"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500">
                Rodízio automático em todas as conexões WhatsApp online ativas.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs space-y-1">
              <p className="font-bold text-slate-200">Resumo da Campanha:</p>
              <p className="text-slate-400">• Nome: {name}</p>
              <p className="text-slate-400">• Lista: {selectedList}</p>
              <p className="text-slate-400">• Tipo: {type}</p>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700 flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Voltar</span>
            </button>
          ) : <div />}

          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1 shadow-lg shadow-cyan-500/20"
            >
              <span>Avançar</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <Send className="w-4 h-4" />
              <span>Iniciar Disparo Agora</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

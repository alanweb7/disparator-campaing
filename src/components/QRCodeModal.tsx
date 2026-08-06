import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  X, 
  CheckCircle2, 
  Smartphone, 
  RefreshCw,
  ShieldCheck
} from 'lucide-react';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessConnect: (name: string, phone: string) => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({
  isOpen,
  onClose,
  onSuccessConnect
}) => {
  const [step, setStep] = useState<'scan' | 'connected'>('scan');
  const [countdown, setCountdown] = useState(45);
  const [numberName, setNumberName] = useState('Vendas Filial Curitiba');
  const [phoneInput, setPhoneInput] = useState('+55 41 99122-3344');

  useEffect(() => {
    if (!isOpen) {
      setStep('scan');
      setCountdown(45);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          return 45;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSimulateScan = () => {
    setStep('connected');
    setTimeout(() => {
      onSuccessConnect(numberName, phoneInput);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 p-6 space-y-5 shadow-2xl relative overflow-hidden">
        {/* Top close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200"
        >
          <X className="w-4 h-4" />
        </button>

        {step === 'scan' ? (
          <>
            <div className="text-center space-y-1">
              <span className="px-3 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-mono font-medium">
                INSTÂNCIA BAILEYS / WHATSAPP WEB
              </span>
              <h3 className="text-xl font-bold text-slate-100">Conectar Novo Aparelho</h3>
              <p className="text-xs text-slate-400">
                Aponte a câmera do seu WhatsApp para emparelhar com a plataforma NEXUS WA.
              </p>
            </div>

            {/* Inputs for Name & Number */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">Identificador da Conexão</label>
                <input
                  type="text"
                  value={numberName}
                  onChange={(e) => setNumberName(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">Número do WhatsApp</label>
                <input
                  type="text"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-cyan-500/50"
                />
              </div>
            </div>

            {/* QR Code Graphic Box */}
            <div className="p-6 rounded-2xl bg-white border border-slate-800 flex flex-col items-center justify-center space-y-3 relative group shadow-inner max-w-xs mx-auto">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://nexuswa.app/connect/session-98410294812"
                alt="WhatsApp QR Code"
                className="w-48 h-48 rounded-lg shadow-md"
              />
              <span className="text-[10px] font-mono text-slate-600 font-bold">
                Expira em {countdown} segundos
              </span>
            </div>

            {/* Simulated Scan Trigger Button */}
            <div className="pt-2 text-center">
              <button
                onClick={handleSimulateScan}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simular Leitura do QR Code pelo Celular</span>
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">WhatsApp Conectado com Sucesso!</h3>
            <p className="text-xs text-slate-400 font-mono">
              Instância emparelhada e adicionada ao rodízio de mensagens da empresa.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

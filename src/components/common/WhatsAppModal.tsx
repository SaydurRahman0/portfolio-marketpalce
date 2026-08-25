import React, { useState, useEffect } from 'react';
import { Modal } from './Modal';
import { MessageSquare, Send, Check } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber?: string;
  projectTitle?: string;
  projectPrice?: number;
  initialMessage?: string;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  onClose,
  whatsappNumber = '+8801812345678',
  projectTitle,
  projectPrice,
  initialMessage,
}) => {
  const defaultText = projectTitle
    ? `Hi Saydur, I am interested in your project "${projectTitle}"${
        projectPrice ? ` (BDT ${projectPrice.toLocaleString()})` : ''
      }. Could you share more details about the setup and delivery?`
    : `Hi Saydur, I reviewed your developer portfolio on DevCraft and would like to discuss a custom project / consultation.`;

  const [message, setMessage] = useState(initialMessage || defaultText);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMessage(initialMessage || defaultText);
      setCopied(false);
    }
  }, [isOpen, projectTitle, projectPrice, initialMessage]);

  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  const handleSendWhatsApp = () => {
    const encoded = encodeURIComponent(message.trim());
    const url = `https://wa.me/${cleanNumber}?text=${encoded}`;
    window.open(url, '_blank');
    onClose();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="md"
      title="Direct WhatsApp Chat"
      subtitle={`Connecting directly with Saydur Rahman (${whatsappNumber})`}
    >
      <div className="space-y-4">
        {projectTitle && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg flex items-center justify-between">
            <div>
              <p className="text-xs text-emerald-400 font-medium">Inquiring about project:</p>
              <p className="text-sm font-semibold text-white">{projectTitle}</p>
            </div>
            {projectPrice !== undefined && projectPrice > 0 && (
              <span className="text-xs font-bold px-2 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-md">
                BDT {projectPrice.toLocaleString()}
              </span>
            )}
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1.5 flex items-center justify-between">
            <span>Your Message Preview:</span>
            <span className="text-[11px] text-gray-500">Edit as needed before sending</span>
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="w-full p-3 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
          />
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3.5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <MessageSquare className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Text'}</span>
          </button>

          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="flex-1 py-2.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-black/40 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Open in WhatsApp</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};

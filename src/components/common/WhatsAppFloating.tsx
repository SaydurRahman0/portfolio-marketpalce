import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WhatsAppModal } from './WhatsAppModal';
import { ISiteSettings } from '../../types';

interface WhatsAppFloatingProps {
  settings?: ISiteSettings | null;
  projectTitle?: string;
  projectPrice?: number;
}

export const WhatsAppFloating: React.FC<WhatsAppFloatingProps> = ({
  settings,
  projectTitle,
  projectPrice,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const number = settings?.whatsappNumber || '+8801812345678';

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 flex items-center group">
        {/* Tooltip on hover */}
        <div className="mr-3 px-3 py-1.5 bg-[#0A0A0A]/95 backdrop-blur-md border border-white/10 text-gray-200 text-xs font-medium rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none hidden sm:block">
          <p className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping"></span>
            <span>Chat on WhatsApp</span>
          </p>
        </div>

        {/* Floating Button */}
        <button
          id="whatsapp-floating-btn"
          type="button"
          onClick={() => setIsOpen(true)}
          className="relative w-14 h-14 bg-[#25D366] hover:scale-110 active:scale-95 text-white rounded-full shadow-2xl shadow-black/80 transition-transform duration-200 cursor-pointer flex items-center justify-center"
          aria-label="Contact via WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white/20" />
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-white"></span>
          </span>
        </button>
      </div>

      <WhatsAppModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        whatsappNumber={number}
        projectTitle={projectTitle}
        projectPrice={projectPrice}
      />
    </>
  );
};

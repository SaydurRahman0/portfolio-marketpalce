import React, { useState } from 'react';
import { ISiteSettings } from '../types';
import { useToast } from '../context/ToastContext';
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  HelpCircle,
  ChevronDown,
  Loader2,
} from 'lucide-react';

interface ContactPageProps {
  settings?: ISiteSettings | null;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const { success } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whatsappNumber = settings?.whatsappNumber || '+8801812345678';
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  const faqs = [
    {
      q: 'How does manual payment verification work?',
      a: 'After clicking Buy Now, select bKash, Nagad, or Bank Transfer. Send the exact amount to the account displayed and submit your Transaction ID. I manually verify incoming bank/mobile banking alerts within 15-30 minutes and grant instant source code access.',
    },
    {
      q: 'What do I receive after my purchase is completed?',
      a: 'You receive an invite to the private GitHub repository, direct zip archive download, comprehensive database schema setup scripts, and environment variable guidelines.',
    },
    {
      q: 'Can you help me deploy the project to my own server or cloud?',
      a: 'Yes! Every purchase comes with setup support. If you need full deployment to AWS, Vercel, Render, or a VPS, you can message me on WhatsApp for quick assistance.',
    },
    {
      q: 'Can I leave a review after purchasing?',
      a: 'Yes! Only verified customers with completed orders can submit star ratings and detailed reviews, which are displayed transparently on the project page.',
    },
    {
      q: 'Do you provide freelance customization services?',
      a: 'Absolutely. I can modify any existing marketplace project to suit your specific branding, add new payment gateways, or build custom full-stack solutions.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      success('Message sent successfully!', 'I will review your inquiry and get back to you shortly.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-bold">
          <Mail className="w-3.5 h-3.5" />
          <span>Get in Touch</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Let's Discuss Your Next Project
        </h1>
        <p className="text-xs sm:text-sm text-gray-400">
          Have a question about a marketplace project, need a custom feature, or want to discuss a full-stack engineering contract? I'd love to hear from you.
        </p>
      </div>

      {/* Main Grid: Form + Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-white">Send a Direct Message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Subject</label>
              <input
                type="text"
                required
                placeholder="Project Inquiry / Custom Feature / Consultation"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                className="w-full p-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">Message</label>
              <textarea
                required
                rows={5}
                placeholder="Please describe your requirements, timeline, or question in detail..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full p-3 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Direct Message</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Contact Details & Direct WhatsApp Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* Direct WhatsApp Callout */}
          <div className="p-6 bg-[#0A0A0A] border border-emerald-500/30 rounded-2xl space-y-4 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Instant WhatsApp Response</h4>
                <p className="text-xs text-emerald-300">Typically replies within 15 minutes</p>
              </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Need immediate assistance regarding a project purchase, payment verification, or custom delivery? Chat with me directly on WhatsApp.
            </p>
            <a
              href={`https://wa.me/${cleanNumber}?text=${encodeURIComponent(
                'Hi Saydur, I am reaching out from DevCraft contact page.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open Chat ({whatsappNumber})</span>
            </a>
          </div>

          {/* Contact Details List */}
          <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-4 text-xs">
            <h4 className="text-sm font-bold text-white">Contact Information</h4>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-300">
                <Mail className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-gray-500 block text-[10px]">Email Address</span>
                  <a
                    href={`mailto:${settings?.contactEmail || 'saydur.dev@example.com'}`}
                    className="hover:text-blue-400 font-medium"
                  >
                    {settings?.contactEmail || 'saydur.dev@example.com'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-gray-300">
                <Phone className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-gray-500 block text-[10px]">Direct Phone</span>
                  <span className="font-medium">{whatsappNumber}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-gray-500 block text-[10px]">Location</span>
                  <span className="font-medium">Dhaka, Bangladesh (Available Worldwide)</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-gray-300">
                <Clock className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-gray-500 block text-[10px]">Working Hours</span>
                  <span className="font-medium">Mon - Sat: 9:00 AM - 10:00 PM (GMT+6)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="space-y-6 pt-6 border-t border-white/10 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">Got Questions? We Have Answers</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-[#0A0A0A] border border-white/10 rounded-xl overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 text-sm font-semibold text-gray-200 hover:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      isOpen ? 'rotate-180 text-blue-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

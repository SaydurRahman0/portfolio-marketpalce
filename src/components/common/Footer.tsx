import React from 'react';
import {
  Code2,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MessageCircle,
  Shield,
  Layers,
  ArrowUpRight,
  Heart,
} from 'lucide-react';
import { ISiteSettings } from '../../types';

interface FooterProps {
  onNavigate: (page: string, param?: string) => void;
  settings?: ISiteSettings | null;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, settings }) => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = settings?.whatsappNumber || '+8801812345678';
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <footer id="main-footer" className="bg-[#0A0A0A] border-t border-white/5 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/30">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-white">
                DEV<span className="text-blue-500">CRAFT</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              {settings?.bio ||
                'Full-stack developer portfolio and digital project marketplace. Production-ready web applications, microservices, and SaaS architectures built with modern engineering craftsmanship.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings?.github || 'https://github.com/saydurrahman5329'}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={settings?.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={settings?.twitter || 'https://twitter.com'}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Twitter Profile"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${cleanNumber}`}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:text-emerald-300 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Portfolio Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About & Experience
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Projects & Marketplace
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Services Offered
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact & Inquiry
                </button>
              </li>
            </ul>
          </div>

          {/* Project Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Project Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects', 'full-stack-saas')}
                  className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Full-Stack SaaS</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects', 'ecommerce-retail')}
                  className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>E-Commerce & Retail</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects', 'business-management')}
                  className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Hospital & ERP Systems</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projects', 'api-authentication')}
                  className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Identity & Auth APIs</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href={`mailto:${settings?.contactEmail || 'saydur.dev@example.com'}`}
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="truncate">{settings?.contactEmail || 'saydur.dev@example.com'}</span>
              </a>
              <a
                href={`https://wa.me/${cleanNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>{whatsappNumber}</span>
              </a>
              <p className="text-[11px] text-gray-500 pt-1">
                Available for freelance contracts, full-time engineering roles, and custom marketplace deliveries.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-[10px] uppercase tracking-widest">
          <p>© {currentYear} DevCraft. All Rights Reserved.</p>
          <div className="flex items-center gap-6 italic">
            <span className="flex items-center gap-1.5 not-italic">
              <span>Manual Payment Verification</span>
              <Shield className="w-3.5 h-3.5 text-blue-400" />
            </span>
            <span className="flex items-center gap-1.5 not-italic">
              <span>Verified Purchases</span>
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

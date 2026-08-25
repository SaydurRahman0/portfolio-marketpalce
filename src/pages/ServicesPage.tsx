import React from 'react';
import { ISiteSettings } from '../types';
import {
  Code2,
  Rocket,
  Server,
  Database,
  ShieldCheck,
  Layout,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  ArrowRight,
  Clock,
  Laptop,
} from 'lucide-react';

interface ServicesPageProps {
  settings?: ISiteSettings | null;
  onNavigate: (page: string, param?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ settings, onNavigate }) => {
  const whatsappNumber = settings?.whatsappNumber || '+8801812345678';
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  const services = [
    {
      title: 'Full-Stack Web App Development',
      icon: Rocket,
      color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/10',
      description:
        'End-to-end custom web applications built with React, Node.js, Express, and MongoDB/PostgreSQL. Tailored precisely to your business workflows.',
      deliverables: [
        'Complete frontend & backend architecture',
        'Authentication & role-based access control',
        'Database indexing & schema optimization',
        'Automated deployment setup',
      ],
    },
    {
      title: 'SaaS MVP Engineering',
      icon: Code2,
      color: 'text-sky-400 border-sky-500/20 bg-sky-500/10',
      description:
        'Rapid turn-around Minimum Viable Products for startups and founders to validate product-market fit with clean, scalable code.',
      deliverables: [
        'Interactive client dashboard & admin panel',
        'Manual or automated billing flows',
        'Clean modular codebase ready for scaling',
        'Production-ready in 2 to 4 weeks',
      ],
    },
    {
      title: 'API Architecture & Integrations',
      icon: Server,
      color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10',
      description:
        'High-performance RESTful APIs, webhook dispatchers, third-party payment gateway connections (bKash, SSLCommerz, Stripe), and external CRM integrations.',
      deliverables: [
        'JWT token & OAuth security layers',
        'Comprehensive OpenAPI / Swagger docs',
        'Rate limiting & anti-abuse throttles',
        'Webhook listeners with retry buffers',
      ],
    },
    {
      title: 'Database Design & Optimization',
      icon: Database,
      color: 'text-purple-400 border-purple-500/20 bg-purple-500/10',
      description:
        'Relational (PostgreSQL, MySQL) and NoSQL (MongoDB Atlas) schema modeling, query profiling, indexing strategies, and automated backup configurations.',
      deliverables: [
        'Normalized & denormalized query patterns',
        'Aggregation pipeline optimization',
        'High-availability configuration advice',
        'Data migration & seeding scripts',
      ],
    },
    {
      title: 'Code Review & Security Hardening',
      icon: ShieldCheck,
      color: 'text-rose-400 border-rose-500/20 bg-rose-500/10',
      description:
        'In-depth audit of your existing codebase to identify performance bottlenecks, memory leaks, security vulnerabilities, and broken architectural patterns.',
      deliverables: [
        'Detailed line-by-line audit report',
        'Refactoring recommendations',
        'Vulnerability remediation fixes',
        'Modern dependency upgrades',
      ],
    },
    {
      title: 'UI/UX Redesign & Modernization',
      icon: Layout,
      color: 'text-amber-400 border-amber-500/20 bg-amber-500/10',
      description:
        'Modernizing legacy web applications with Tailwind CSS, responsive layouts, micro-interactions, dark mode aesthetics, and WCAG accessibility standards.',
      deliverables: [
        'Mobile-first responsive layouts',
        'Fluid animations & micro-interactions',
        'Reusable design system & UI components',
        'Lighthouse performance scores 95+',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Professional Engineering Services</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Bespoke Full-Stack Development Solutions
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
          Whether you need a custom SaaS platform built from scratch, modification of one of my marketplace projects, or a dedicated software engineer for your team, I deliver clean, production-ready code.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, idx) => {
          const Icon = service.icon;
          return (
            <div
              key={idx}
              className="p-6 bg-[#0A0A0A] border border-white/10 rounded-xl flex flex-col justify-between space-y-5 hover:border-white/20 transition-colors"
            >
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-lg border flex items-center justify-center ${service.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white">{service.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{service.description}</p>
                <div className="pt-2 border-t border-white/5 space-y-2">
                  <p className="text-[11px] font-bold text-gray-300">Deliverables:</p>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <a
                href={`https://wa.me/${cleanNumber}?text=${encodeURIComponent(
                  `Hi Saydur, I am interested in your service: "${service.title}". Let's discuss requirements.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-3 bg-[#050505] hover:bg-emerald-950/60 text-gray-300 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          );
        })}
      </div>

      {/* Engagement Models Banner */}
      <div className="p-8 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-xl font-bold text-white">How We Can Work Together</h2>
          <p className="text-xs text-gray-400">
            Flexible collaboration structures tailored to your project timeline and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-[#050505] border border-white/10 rounded-xl text-center space-y-2">
            <h4 className="text-sm font-bold text-white">Fixed-Price Project</h4>
            <p className="text-xs text-gray-400">
              Clear scope, defined deliverables, and guaranteed milestone delivery dates.
            </p>
          </div>
          <div className="p-4 bg-[#050505] border border-white/10 rounded-xl text-center space-y-2">
            <h4 className="text-sm font-bold text-white">Monthly Dedicated</h4>
            <p className="text-xs text-gray-400">
              Full-time or part-time senior developer dedicated to your startup sprint backlog.
            </p>
          </div>
          <div className="p-4 bg-[#050505] border border-white/10 rounded-xl text-center space-y-2">
            <h4 className="text-sm font-bold text-white">Marketplace Customization</h4>
            <p className="text-xs text-gray-400">
              Buy any project from my marketplace and hire me to customize brand & feature sets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

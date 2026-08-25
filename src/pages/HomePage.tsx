import React from 'react';
import { IProject, ISiteSettings, IReview } from '../types';
import { ProjectCard } from '../components/marketplace/ProjectCard';
import { StarRating } from '../components/common/StarRating';
import {
  Code2,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Zap,
  Layers,
  Terminal,
  Database,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Cpu,
  GitBranch,
} from 'lucide-react';

interface HomePageProps {
  projects: IProject[];
  settings?: ISiteSettings | null;
  onNavigate: (page: string, param?: string) => void;
  onBuyProject: (project: IProject) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  projects,
  settings,
  onNavigate,
  onBuyProject,
}) => {
  const featuredProjects = projects.filter(p => p.isFeatured).slice(0, 4);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4);

  const whatsappNumber = settings?.whatsappNumber || '+8801812345678';
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');

  const techCategories = [
    {
      category: 'Frontend & UI',
      icon: Layers,
      color: 'text-sky-400 border-sky-500/20 bg-sky-500/10',
      items: ['React 18/19', 'Next.js 14/15', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit'],
    },
    {
      category: 'Backend & APIs',
      icon: Terminal,
      color: 'text-blue-400 border-blue-500/20 bg-blue-500/10',
      items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'JWT & OAuth', 'Microservices'],
    },
    {
      category: 'Databases & Storage',
      icon: Database,
      color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10',
      items: ['MongoDB Atlas', 'PostgreSQL', 'Prisma ORM', 'Mongoose', 'Redis Cache', 'Firebase'],
    },
    {
      category: 'DevOps & Tooling',
      icon: Cpu,
      color: 'text-purple-400 border-purple-500/20 bg-purple-500/10',
      items: ['Docker', 'Git / GitHub CI', 'Vercel / Render', 'Postman', 'Linux / VPS', 'Cloud Architecture'],
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Explore & Test Live Demos',
      desc: 'Browse full-stack projects, review live interactive deployments, inspect screenshots, and examine tech stacks.',
    },
    {
      step: '02',
      title: 'Manual Secure Checkout',
      desc: 'Place your order and transfer via bKash, Nagad, or Bank. Submit your transaction ID for fast manual verification.',
    },
    {
      step: '03',
      title: 'Instant Source Delivery',
      desc: 'Get immediate GitHub repository invite, clean zip download, complete setup documentation, and developer WhatsApp support.',
    },
    {
      step: '04',
      title: 'Verified Customer Reviews',
      desc: 'Once your purchase is completed, share your verified review and rating to guide other developers and founders.',
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* HERO SECTION */}
      <section className="relative pt-12 md:pt-20 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Availability Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A] border border-white/10 text-xs font-semibold text-gray-300 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Available for New Projects & Freelance Contracts</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Full-Stack Developer <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-emerald-400">
                  & Digital Project Marketplace
                </span>
              </h1>

              {/* Tagline */}
              <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
                Hi, I'm <strong className="text-gray-200 font-semibold">{settings?.developerName || 'Saydur Rahman'}</strong>.
                I build production-ready full-stack applications, scalable SaaS microservices, and modern UI systems. Explore my open portfolio or purchase pre-built commercial source code.
              </p>

              {/* Primary Hero CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow-sm shadow-blue-600/30 flex items-center gap-2 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Explore Marketplace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${cleanNumber}?text=${encodeURIComponent(
                    "Hi Saydur, I visited your portfolio on DevCraft and would like to discuss a custom project."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/30 font-semibold text-sm rounded-lg shadow-sm flex items-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Chat</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="px-5 py-3.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-semibold text-sm rounded-lg transition-all cursor-pointer"
                >
                  About Me
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
                <div>
                  <p className="text-2xl font-extrabold text-white">
                    {projects.length}+
                  </p>
                  <p className="text-xs text-gray-400">Total Projects</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-emerald-400">100%</p>
                  <p className="text-xs text-gray-400">Production Ready</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-amber-400">4.9 ★</p>
                  <p className="text-xs text-gray-400">Customer Rating</p>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md bg-[#0A0A0A] p-6 rounded-2xl border border-white/10 shadow-2xl space-y-5">
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"
                        alt="Saydur Rahman"
                        className="w-12 h-12 rounded-xl object-cover border border-white/20"
                      />
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#0A0A0A]"></span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">
                        {settings?.developerName || 'Saydur Rahman'}
                      </h3>
                      <p className="text-xs text-blue-400 font-medium">
                        {settings?.developerTitle || 'Full-Stack Software Engineer'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full text-[10px] font-bold">
                    PRO ARCHITECT
                  </span>
                </div>

                {/* Code Terminal snippet preview */}
                <div className="bg-[#050505] p-3.5 rounded-xl border border-white/10 font-mono text-xs text-gray-300 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-gray-600 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                    <span className="text-[10px] text-gray-500 ml-2">architect.config.ts</span>
                  </div>
                  <p className="text-blue-400 font-semibold">const devcraft = &#123;</p>
                  <p className="pl-3 text-gray-400">stack: <span className="text-emerald-400">["React", "Node", "MongoDB", "Express"]</span>,</p>
                  <p className="pl-3 text-gray-400">cleanArchitecture: <span className="text-amber-400">true</span>,</p>
                  <p className="pl-3 text-gray-400">instantDelivery: <span className="text-emerald-400">"Verified GitHub & Zip"</span>,</p>
                  <p className="pl-3 text-gray-400">support: <span className="text-sky-400">"Direct WhatsApp 1-on-1"</span></p>
                  <p className="text-blue-400 font-semibold">&#125;;</p>
                </div>

                {/* Quick Highlight Cards */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 bg-[#111111] border border-white/10 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-400 mb-1">
                      <Zap className="w-4 h-4" />
                      <span className="text-xs font-bold text-gray-200">High Performance</span>
                    </div>
                    <p className="text-[11px] text-gray-400">Optimized bundle size & database queries</p>
                  </div>
                  <div className="p-3 bg-[#111111] border border-white/10 rounded-lg">
                    <div className="flex items-center gap-2 text-emerald-400 mb-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-xs font-bold text-gray-200">Production Code</span>
                    </div>
                    <p className="text-[11px] text-gray-400">Security-tested with JWT & bcrypt hashing</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Browse All Commercial Projects</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold tracking-wider uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hand-Picked Source Code</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Featured Marketplace Projects
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>View All {projects.length} Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={slug => onNavigate('project-detail', slug)}
              onBuyNow={onBuyProject}
            />
          ))}
        </div>
      </section>

      {/* TECHNICAL SKILLS & STACK MATRIX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
            Technical Proficiency
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Engineered with Modern Technologies
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            Every application is architected from scratch using industry standards, clean separation of concerns, and robust TypeScript/JavaScript environments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="bg-[#0A0A0A] border border-white/10 rounded-xl p-6 space-y-4 hover:border-white/20 transition-colors"
              >
                <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${cat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white">{cat.category}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="px-2.5 py-1 rounded-md bg-[#111111] border border-white/10 text-xs font-medium text-gray-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW THE MARKETPLACE & MANUAL PURCHASING WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 sm:p-12 relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              Transparent Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              How Project Purchasing & Delivery Works
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              Straightforward manual payment flow via bKash, Nagad, and Bank Transfer with verified developer delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-5 bg-[#111111] border border-white/10 rounded-xl space-y-3 relative"
              >
                <span className="text-2xl font-black text-blue-500/40">{step.step}</span>
                <h4 className="text-sm font-bold text-white">{step.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM DIRECT WHATSAPP CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 text-center md:text-left">
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-bold inline-block">
              Custom Requirements?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Need a Custom Project or Feature Modification?
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl">
              I can customize any marketplace project to match your brand, integrate third-party payment gateways, or build a bespoke SaaS MVP from scratch.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${cleanNumber}?text=${encodeURIComponent(
                "Hi Saydur, I'd like to discuss a custom web application project."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 text-gray-200 font-semibold text-sm rounded-lg border border-white/10 transition-all cursor-pointer"
            >
              Contact Form
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

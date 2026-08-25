import React from "react";
import { ISiteSettings } from "../types";
import {
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  Download,
  MessageCircle,
  Mail,
  CheckCircle2,
  GitCommit,
  Sparkles,
  Server,
  Layers,
  ShieldCheck,
} from "lucide-react";

interface AboutPageProps {
  settings?: ISiteSettings | null;
  onNavigate: (page: string, param?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  settings,
  onNavigate,
}) => {
  const whatsappNumber = settings?.whatsappNumber || "+8801812345678";
  const cleanNumber = whatsappNumber.replace(/[^0-9]/g, "");

  const experiences = [
    {
      role: "Lead Full-Stack Engineer & Architect",
      company: "Freelance & DevCraft Marketplace",
      period: "2023 - Present",
      desc: "Architecting high-concurrency SaaS products, microservices, and full-stack web applications for global and local clients. Maintaining production open-source and commercial boilerplates.",
      skills: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "PostgreSQL",
        "Docker",
      ],
    },
    {
      role: "Senior Frontend & MERN Developer",
      company: "TechFlow Solutions",
      period: "2021 - 2023",
      desc: "Developed responsive administrative dashboards, e-commerce storefronts, and integrated complex third-party APIs. Reduced page load times by 40% using modern bundle optimization techniques.",
      skills: ["Next.js", "React", "Tailwind CSS", "Redux", "REST APIs"],
    },
    {
      role: "Junior Web Developer",
      company: "Innovate Digital Agency",
      period: "2019 - 2021",
      desc: "Built custom business websites, customer portals, and internal content management systems. Implemented relational database schemas and automated deployment scripts.",
      skills: ["JavaScript", "HTML5/CSS3", "Node.js", "MySQL", "Git"],
    },
  ];

  const education = [
    {
      degree: "B.Sc. in Computer Science & Engineering",
      institution: "Leading University",
      year: "2015 - 2019",
      grade: "Distinction in Software Engineering",
    },
  ];

  const certifications = [
    "Certified MongoDB Database Administrator",
    "AWS Certified Cloud Practitioner",
    "Meta Certified Front-End Developer",
    "Advanced Node.js & Express Security Specialization",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Intro Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden border-2 border-blue-500/40 shadow-2xl p-1 bg-[#0A0A0A]">
              <img
                src="/assets/Saydur Rahman.jpeg"
                alt="Saydur Rahman"
                className="w-full h-full object-cover rounded-[20px]"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 px-3.5 py-1.5 bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 rounded-xl text-xs font-bold shadow-xl backdrop-blur-md flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>5+ Years Experience</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-bold">
            <Code2 className="w-3.5 h-3.5" />
            <span>About The Developer</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Saydur Rahman
          </h1>
          <p className="text-base text-blue-400 font-semibold">
            {settings?.developerTitle ||
              "Full-Stack Software Engineer & Solutions Architect"}
          </p>

          <p className="text-sm text-[#E0E0E0]/80 leading-relaxed max-w-2xl">
            {settings?.bio ||
              "I am a passionate full-stack engineer dedicated to building scalable web applications, robust backend architectures, and delightful user experiences. Over the past 5+ years, I have engineered multiple SaaS platforms, e-commerce stores, and enterprise management tools from concept to deployment."}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <a
              href={`https://wa.me/${cleanNumber}?text=${encodeURIComponent(
                "Hi Saydur, I reviewed your About page and would like to connect.",
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 flex items-center gap-2 cursor-pointer transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Direct WhatsApp Inquiry</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="px-5 py-2.5 bg-[#0A0A0A] hover:bg-white/5 text-[#E0E0E0] border border-white/10 font-semibold text-xs rounded-xl transition-all cursor-pointer"
            >
              View My Projects
            </button>
          </div>
        </div>
      </div>

      {/* Engineering Philosophy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Clean Architecture</h3>
          <p className="text-xs text-[#E0E0E0]/70 leading-relaxed">
            I write modular, decoupled code with strict separation of concerns,
            comprehensive error handling, and reusable components that stand the
            test of scaling.
          </p>
        </div>

        <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">
            Security & Performance
          </h3>
          <p className="text-xs text-[#E0E0E0]/70 leading-relaxed">
            Every route is protected with JWT verification, password hashing,
            parameterized database queries, and thorough validation to prevent
            injections.
          </p>
        </div>

        <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
            <Server className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Production Ready</h3>
          <p className="text-xs text-[#E0E0E0]/70 leading-relaxed">
            All marketplace source code includes seed scripts, comprehensive
            setup guides, clear environment definitions, and containerization
            ready for cloud deployment.
          </p>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
          <Briefcase className="w-4 h-4" />
          <span>Professional Experience</span>
        </div>
        <h2 className="text-2xl font-extrabold text-white">
          Career History & Milestones
        </h2>

        <div className="space-y-4">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-white">{exp.role}</h3>
                  <p className="text-xs font-semibold text-blue-400">
                    {exp.company}
                  </p>
                </div>
                <span className="text-xs font-medium text-neutral-400 px-2.5 py-1 bg-[#050505] rounded-lg border border-white/10 self-start sm:self-auto">
                  {exp.period}
                </span>
              </div>
              <p className="text-xs text-[#E0E0E0]/70 leading-relaxed">
                {exp.desc}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.skills.map((s, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 rounded-md bg-[#050505] text-[10px] font-medium text-neutral-300 border border-white/5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Education */}
        <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>
          {education.map((edu, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
              <p className="text-xs text-blue-400 font-semibold">
                {edu.institution}
              </p>
              <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
                <span>{edu.grade}</span>
                <span>{edu.year}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Certifications & Badges</span>
          </div>
          <ul className="space-y-2.5">
            {certifications.map((cert, idx) => (
              <li
                key={idx}
                className="flex items-center gap-2.5 text-xs text-[#E0E0E0]/80"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

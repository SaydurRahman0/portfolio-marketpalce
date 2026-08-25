import React, { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { IProject, IReview, ISiteSettings } from '../types';
import { ScreenshotGallery } from '../components/marketplace/ScreenshotGallery';
import { StarRating } from '../components/common/StarRating';
import { Badge } from '../components/common/Badge';
import { WhatsAppModal } from '../components/common/WhatsAppModal';
import {
  ExternalLink,
  Github,
  ShoppingCart,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  MessageCircle,
  ShieldCheck,
  Zap,
  Layers,
  FileCode2,
  FolderGit2,
  Lock,
  User,
} from 'lucide-react';

interface ProjectDetailsPageProps {
  slug: string;
  settings?: ISiteSettings | null;
  onBack: () => void;
  onViewProject: (slug: string) => void;
  onBuyProject: (project: IProject) => void;
}

export const ProjectDetailsPage: React.FC<ProjectDetailsPageProps> = ({
  slug,
  settings,
  onBack,
  onViewProject,
  onBuyProject,
}) => {
  const [project, setProject] = useState<IProject | null>(null);
  const [reviews, setReviews] = useState<IReview[]>([]);
  const [relatedProjects, setRelatedProjects] = useState<IProject[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const fetchDetails = async () => {
      setIsLoading(true);
      try {
        const res = await api.getProjectBySlug(slug);
        if (isMounted && res.project) {
          setProject(res.project);
          setReviews(res.reviews || []);
          setRelatedProjects(res.relatedProjects || []);
        }
      } catch (err) {
        console.error('Failed to load project:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchDetails();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-xs text-gray-400">Loading project details...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-gray-200">Project Not Found</h2>
        <p className="text-xs text-gray-400">The project you are looking for does not exist or has been removed.</p>
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
        >
          Return to Projects
        </button>
      </div>
    );
  }

  const isFree = project.isFree || project.price === 0;
  const whatsappNumber = settings?.whatsappNumber || '+8801812345678';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Back navigation */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to all projects</span>
      </button>

      {/* Main Grid: Gallery + Project Info */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-7 space-y-6">
          <ScreenshotGallery
            thumbnail={project.thumbnail}
            screenshots={project.screenshots}
            title={project.title}
          />

          {/* Key Features Breakdown */}
          {project.features && project.features.length > 0 && (
            <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Key Features & Functional Capabilities</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Long Description & Architecture */}
          <div className="p-6 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-4">
            <h3 className="text-sm font-bold text-white">Project Overview & Architecture</h3>
            <div className="text-xs text-gray-300 leading-relaxed whitespace-pre-line">
              {project.longDescription || project.shortDescription}
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Action Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-6 sticky top-20">
            {/* Header / Category / Rating */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  {project.category.replace(/-/g, ' ')}
                </span>
                {project.isFeatured && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
                    Featured Project
                  </span>
                )}
              </div>

              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {project.title}
              </h1>

              <div className="flex items-center gap-3 pt-1">
                <StarRating
                  rating={project.averageRating || 5.0}
                  reviewCount={reviews.length}
                  showScore
                  size="sm"
                />
              </div>
            </div>

            {/* Short Description */}
            <p className="text-xs text-gray-400 leading-relaxed">
              {project.shortDescription}
            </p>

            {/* Pricing Section */}
            <div className="p-4 bg-[#050505] border border-white/10 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-[11px] text-gray-500">Commercial License</p>
                <p className="text-xl font-black text-blue-400">
                  {isFree ? 'FREE & OPEN SOURCE' : `BDT ${project.price.toLocaleString()}`}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isFree
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                }`}
              >
                {isFree ? 'Instant Access' : 'Verified Purchase'}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onBuyProject(project)}
                className={`w-full py-3.5 px-4 font-semibold text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer ${
                  isFree
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isFree ? (
                  <>
                    <FolderGit2 className="w-4 h-4" />
                    <span>Claim Free Source Code</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Purchase Project (Manual Checkout)</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 px-3 bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setIsWhatsAppOpen(true)}
                  className="py-2.5 px-3 bg-emerald-950/50 hover:bg-emerald-900/50 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Ask on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Tech Stack List */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <p className="text-xs font-bold text-gray-300">Technology Stack:</p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-[#050505] border border-white/10 text-xs font-medium text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Deliverables checklist */}
            <div className="space-y-2 text-xs text-gray-400 pt-2 border-t border-white/10">
              <p className="font-bold text-gray-300">What is included:</p>
              <ul className="space-y-1.5">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Clean, commented JavaScript/React codebase</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Database models & initial seed scripts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Comprehensive README & environment instructions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Direct setup consultation via WhatsApp</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Reviews Section */}
      <section className="space-y-6 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-white">Verified Customer Reviews</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Only verified customers who purchased this project can submit ratings and feedback.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <StarRating rating={project.averageRating || 5.0} showScore size="md" />
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map(review => (
              <div
                key={review.id}
                className="p-5 bg-[#0A0A0A] border border-white/10 rounded-xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={review.user.profileImage || 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'}
                      alt={review.user.name}
                      className="w-8 h-8 rounded-lg bg-white/5 object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{review.user.name}</h4>
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        Verified Purchase
                      </span>
                    </div>
                  </div>
                  <StarRating rating={review.rating} size="xs" />
                </div>
                <p className="text-xs text-gray-300 leading-relaxed italic">
                  "{review.comment}"
                </p>
                <p className="text-[10px] text-gray-500">
                  {new Date(review.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 bg-[#0A0A0A] border border-white/10 rounded-xl text-center">
            <p className="text-xs text-gray-400">
              No verified reviews for this project yet. Be the first to purchase and review!
            </p>
          </div>
        )}
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-white/10">
          <h2 className="text-xl font-extrabold text-white">Related Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProjects.map(rel => (
              <div
                key={rel.id}
                onClick={() => onViewProject(rel.slug)}
                className="p-4 bg-[#0A0A0A] border border-white/10 hover:border-blue-500/50 rounded-xl cursor-pointer transition-all space-y-3 group"
              >
                <img
                  src={rel.thumbnail}
                  alt={rel.title}
                  className="w-full h-36 object-cover rounded-lg group-hover:scale-102 transition-transform"
                />
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">
                    {rel.shortDescription}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-white/5">
                  <span className="font-bold text-blue-400">
                    {rel.isFree ? 'FREE' : `BDT ${rel.price.toLocaleString()}`}
                  </span>
                  <span className="text-gray-400 font-medium">View details →</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Project WhatsApp modal */}
      <WhatsAppModal
        isOpen={isWhatsAppOpen}
        onClose={() => setIsWhatsAppOpen(false)}
        whatsappNumber={whatsappNumber}
        projectTitle={project.title}
        projectPrice={project.price}
      />
    </div>
  );
};

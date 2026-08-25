import React from 'react';
import { IProject } from '../../types';
import { StarRating } from '../common/StarRating';
import { Badge } from '../common/Badge';
import { ExternalLink, ArrowRight, Eye, ShoppingCart, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: IProject;
  onViewDetails: (slug: string) => void;
  onBuyNow?: (project: IProject) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewDetails, onBuyNow }) => {
  const isFree = project.isFree || project.price === 0;

  return (
    <div
      id={`project-card-${project.id}`}
      className="group relative bg-[#111111] hover:bg-[#141414] border border-white/10 hover:border-white/20 rounded-xl overflow-hidden transition-all duration-300 flex flex-col h-full shadow-lg"
    >
      {/* Thumbnail with overlay badges */}
      <div className="relative h-44 w-full overflow-hidden bg-[#1A1A1A]">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/40 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          {project.isFeatured && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] uppercase font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-md">
              <Sparkles className="w-3 h-3 fill-amber-300" />
              Featured
            </span>
          )}
          <span
            className={`inline-flex items-center px-2 py-1 rounded text-[10px] uppercase tracking-wider font-bold border shadow-md ${
              isFree
                ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
            }`}
          >
            {isFree ? 'FREE' : `BDT ${project.price.toLocaleString()}`}
          </span>
        </div>

        {/* Live Demo Quick Action button on image hover */}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-3 right-3 p-2 bg-[#0A0A0A]/90 hover:bg-blue-600 text-gray-200 hover:text-white rounded-lg text-xs font-semibold backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all flex items-center gap-1 shadow-lg cursor-pointer"
            onClick={e => e.stopPropagation()}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="text-[10px]">Preview</span>
          </a>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Rating & Category header */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">
              {project.category.replace(/-/g, ' ')}
            </span>
            <StarRating
              rating={project.averageRating || 5.0}
              reviewCount={project.reviewCount || 0}
              showScore
              size="xs"
            />
          </div>

          {/* Title */}
          <h3
            onClick={() => onViewDetails(project.slug)}
            className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors line-clamp-1 cursor-pointer"
          >
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-xs text-gray-400 mt-1.5 line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        <div>
          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-white/5 border border-white/5 text-[9px] text-gray-400 rounded"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-1 bg-white/5 text-[9px] text-gray-400 rounded">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          {/* Action Row */}
          <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                  title="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onViewDetails(project.slug)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Details
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onBuyNow) onBuyNow(project);
                  else onViewDetails(project.slug);
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-sm transition-all cursor-pointer ${
                  isFree
                    ? 'bg-white/10 hover:bg-white/20 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30'
                }`}
              >
                {isFree ? (
                  <>
                    <span>Get Free</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Buy Now</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

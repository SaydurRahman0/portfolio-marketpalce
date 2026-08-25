import React, { useState, useMemo } from 'react';
import { IProject, ICategory } from '../types';
import { ProjectCard } from '../components/marketplace/ProjectCard';
import { ProjectFilters } from '../components/marketplace/ProjectFilters';
import { EmptyState } from '../components/common/EmptyState';
import { ShoppingBag, Sparkles, FolderSearch } from 'lucide-react';

interface ProjectsPageProps {
  projects: IProject[];
  categories: ICategory[];
  initialCategory?: string;
  onViewProject: (slug: string) => void;
  onBuyProject: (project: IProject) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  projects,
  categories,
  initialCategory = 'all',
  onViewProject,
  onBuyProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedTech, setSelectedTech] = useState<string>('all');
  const [priceType, setPriceType] = useState<'all' | 'free' | 'paid'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }

      // Tech filter
      if (
        selectedTech !== 'all' &&
        !p.techStack.some(t => t.toLowerCase() === selectedTech.toLowerCase())
      ) {
        return false;
      }

      // Price type filter
      if (priceType === 'free' && (!p.isFree && p.price > 0)) {
        return false;
      }
      if (priceType === 'paid' && (p.isFree || p.price === 0)) {
        return false;
      }

      // Search Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = p.title.toLowerCase().includes(q);
        const matchDesc = p.shortDescription.toLowerCase().includes(q);
        const matchLong = (p.longDescription || '').toLowerCase().includes(q);
        const matchTech = p.techStack.some(t => t.toLowerCase().includes(q));
        const matchCategory = p.category.toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchLong && !matchTech && !matchCategory) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      }
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'price-asc') {
        return a.price - b.price;
      }
      if (sortBy === 'price-desc') {
        return b.price - a.price;
      }
      if (sortBy === 'rating') {
        return (b.averageRating || 0) - (a.averageRating || 0);
      }
      return 0;
    });
  }, [projects, selectedCategory, selectedTech, priceType, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedTech !== 'all' ||
    priceType !== 'all' ||
    searchQuery !== '';

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedTech('all');
    setPriceType('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-bold">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Project Marketplace & Showcase</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Explore All Projects
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
              Browse full-stack commercial boilerplates, open-source repositories, and SaaS templates. All source code is tested, documented, and production ready.
            </p>
          </div>
          <div className="text-xs text-gray-400 font-medium">
            Showing <strong className="text-white">{filteredProjects.length}</strong> of{' '}
            {projects.length} projects
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <ProjectFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedTech={selectedTech}
        onSelectTech={setSelectedTech}
        priceType={priceType}
        onSelectPriceType={setPriceType}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={onViewProject}
              onBuyNow={onBuyProject}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FolderSearch}
          title="No projects found"
          description="We couldn't find any projects matching your selected category, tech stack, or search query. Try adjusting your filters."
          actionLabel="Reset All Filters"
          onAction={handleResetFilters}
        />
      )}
    </div>
  );
};

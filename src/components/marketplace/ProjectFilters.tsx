import React from 'react';
import { ICategory } from '../../types';
import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface ProjectFiltersProps {
  categories: ICategory[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedTech: string;
  onSelectTech: (tech: string) => void;
  priceType: 'all' | 'free' | 'paid';
  onSelectPriceType: (type: 'all' | 'free' | 'paid') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const COMMON_TECHS = [
  'React',
  'Node.js',
  'Express',
  'Next.js',
  'TypeScript',
  'MongoDB',
  'PostgreSQL',
  'Tailwind CSS',
  'Docker',
];

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedTech,
  onSelectTech,
  priceType,
  onSelectPriceType,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onReset,
  hasActiveFilters,
}) => {
  return (
    <div className="space-y-4 bg-[#111111] border border-white/10 rounded-xl p-5">
      {/* Search & Top Controls */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        {/* Search bar */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects by title, keywords, or features..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 bg-[#050505] border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Price & Sort Controls */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          {/* Price Type Segmented Buttons */}
          <div className="flex p-1 bg-[#050505] border border-white/10 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => onSelectPriceType('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                priceType === 'all'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => onSelectPriceType('free')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                priceType === 'free'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Free
            </button>
            <button
              type="button"
              onClick={() => onSelectPriceType('paid')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                priceType === 'paid'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Paid
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="relative shrink-0 flex-1 sm:flex-initial">
            <select
              value={sortBy}
              onChange={e => onSortChange(e.target.value)}
              className="w-full appearance-none pl-3 pr-8 py-2.5 bg-[#050505] border border-white/10 rounded-lg text-xs font-semibold text-gray-200 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 text-gray-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Reset Filters */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0"
              title="Clear all filters"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-[#050505] hover:bg-white/5 text-gray-400 hover:text-gray-200 border border-white/10'
          }`}
        >
          All Categories
        </button>

        {categories.map(cat => {
          const isActive = selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-[#050505] hover:bg-white/5 text-gray-400 hover:text-gray-200 border border-white/10'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Tech Stack filter pills */}
      <div className="flex items-center gap-1.5 flex-wrap pt-2 border-t border-white/5">
        <span className="text-[11px] text-gray-500 font-medium mr-1 flex items-center gap-1">
          <SlidersHorizontal className="w-3 h-3" />
          Tech:
        </span>
        {COMMON_TECHS.map(tech => {
          const isSelected = selectedTech.toLowerCase() === tech.toLowerCase();
          return (
            <button
              key={tech}
              type="button"
              onClick={() => onSelectTech(isSelected ? 'all' : tech)}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all cursor-pointer ${
                isSelected
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                  : 'bg-[#050505] hover:bg-white/5 text-gray-400 hover:text-gray-200 border border-white/10'
              }`}
            >
              {tech}
            </button>
          );
        })}
      </div>
    </div>
  );
};

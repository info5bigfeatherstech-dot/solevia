import React from 'react';
import { Link } from 'react-router-dom';
import type { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <article className="bg-white border border-[#E5E1DA] rounded-[3px] overflow-hidden flex flex-col group transition-all duration-150 hover:border-[#7A2E3A]/40 hover:shadow-xs">
      {/* Category Image - 4:5 aspect ratio */}
      <Link
        to={`/category/${category.slug}`}
        className="block relative aspect-[4/5] bg-[#FAF8F5] overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
        <div className="absolute bottom-2.5 left-2.5 bg-white/95 text-[11px] font-medium text-[#1F1F1F] px-2.5 py-0.5 border border-[#E5E1DA] rounded-[2px]">
          {category.dressCount} Export Styles
        </div>
      </Link>

      {/* Text Info */}
      <div className="p-4 flex flex-col flex-grow justify-between text-left">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#1F1F1F] mb-1.5">
            <Link to={`/category/${category.slug}`} className="hover:text-[#7A2E3A] transition-colors">
              {category.name}
            </Link>
          </h3>
          <p className="text-xs text-[#6B6B6B] leading-relaxed mb-3 line-clamp-2">
            {category.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E5E1DA] flex items-center justify-between">
          <span className="text-[11px] text-[#6B6B6B]">
            From {category.typicalMoq}
          </span>
          <Link
            to={`/category/${category.slug}`}
            className="text-xs font-semibold text-[#7A2E3A] hover:underline"
          >
            View collection &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
};

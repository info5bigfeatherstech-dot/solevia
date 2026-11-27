import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { CategoryCard } from '../components/CategoryCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageTitle } from '../utils/usePageTitle';

export const CategoriesPage: React.FC = () => {
  usePageTitle(
    'Dress Categories & Product Collections',
    'Explore our wholesale women\'s dress collections: casual, evening gowns, maxi dresses, partywear, office sheath dresses, plus size, and summer frocks for export.'
  );

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      {/* Top Header Banner */}
      <div className="bg-white border-b border-[#E5E1DA] py-8">
        <div className="container-b2b text-left">
          <Breadcrumbs items={[{ label: 'Categories' }]} />
          
          <div className="mt-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              B2B Catalogue
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1F1F1F] mt-1">
              Wholesale Dress Categories
            </h1>
            <p className="text-sm sm:text-base text-[#6B6B6B] mt-2 max-w-3xl leading-relaxed">
              We manufacture across 8 specialized women's dress lines. Each category is engineered with customized pattern grading, high-grade fabrics, and international standard finishing.
            </p>
          </div>
        </div>
      </div>

      {/* Main Categories Grid */}
      <div className="container-b2b mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>

        {/* Commercial Customization Banner */}
        <div className="mt-14 bg-white border border-[#E5E1DA] p-8 rounded-[3px] text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#1F1F1F]">
                Need a Custom Silhouette or Bespoke Print Run?
              </h2>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                If you have custom tech packs or specific fabric blends not listed in our catalogue, our sampling studio creates tailored counter samples within 5–7 working days.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/contact"
                className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium px-6 py-3 rounded-[2px] transition-colors"
              >
                Inquire for Custom Development
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

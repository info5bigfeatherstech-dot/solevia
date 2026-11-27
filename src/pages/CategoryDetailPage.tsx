import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageTitle } from '../utils/usePageTitle';

export const CategoryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const category = categories.find((c) => c.slug === slug) || categories[0];
  const categoryProducts = products.filter((p) => p.categoryId === category.id);
  // If fewer than 4 products for this specific category in mockup, supplement with products to demonstrate robust grid
  const displayProducts = categoryProducts.length > 0 
    ? categoryProducts 
    : products.slice(0, 4);

  usePageTitle(
    `${category.name} – Wholesale & Export`,
    `Wholesale export manufacturing of ${category.name}. Baseline MOQ ${category.typicalMoq}, custom size grading, and international private label production.`
  );

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      {/* Category Header Banner */}
      <div className="bg-white border-b border-[#E5E1DA] py-8">
        <div className="container-b2b text-left">
          <Breadcrumbs
            items={[
              { label: 'Categories', path: '/categories' },
              { label: category.name },
            ]}
          />

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
                Export Product Line
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F1F1F]">
                {category.name}
              </h1>
              <p className="text-sm sm:text-base text-[#6B6B6B] max-w-2xl leading-relaxed">
                {category.shortDescription} Available for private label manufacturing with full tech pack grading and custom packaging.
              </p>

              <div className="pt-3 flex flex-wrap gap-4 text-xs text-[#1F1F1F]">
                <div className="bg-[#FAF8F5] border border-[#E5E1DA] px-3 py-1.5 rounded-[2px]">
                  <strong>Standard MOQ:</strong> {category.typicalMoq}
                </div>
                <div className="bg-[#FAF8F5] border border-[#E5E1DA] px-3 py-1.5 rounded-[2px]">
                  <strong>Sampling Time:</strong> 5–7 Working Days
                </div>
                <div className="bg-[#FAF8F5] border border-[#E5E1DA] px-3 py-1.5 rounded-[2px]">
                  <strong>Bulk Lead Time:</strong> 20–30 Days
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to={`/contact?category=${encodeURIComponent(category.name)}`}
                className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium px-5 py-3 rounded-[2px] transition-colors"
              >
                Inquire for this Category
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container-b2b mt-10">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6 pb-3 border-b border-[#E5E1DA] text-left">
          <p className="text-sm font-medium text-[#1F1F1F]">
            Showing <strong className="text-[#7A2E3A]">{displayProducts.length}</strong> Export Styles in {category.name}
          </p>
          <span className="text-xs text-[#6B6B6B]">
            All prices quoted per request based on target volume
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>

        {/* Other Categories Links */}
        <div className="mt-16 bg-white border border-[#E5E1DA] p-6 rounded-[3px] text-left">
          <h2 className="font-serif text-xl font-semibold text-[#1F1F1F] mb-4">
            Explore Other Dress Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories
              .filter((c) => c.id !== category.id)
              .map((c) => (
                <Link
                  key={c.id}
                  to={`/category/${c.slug}`}
                  className="bg-[#FAF8F5] border border-[#E5E1DA] hover:border-[#7A2E3A] hover:text-[#7A2E3A] text-xs font-medium text-[#1F1F1F] px-3 py-2 rounded-[2px] transition-colors"
                >
                  {c.name} ({c.dressCount})
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

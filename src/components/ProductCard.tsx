import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onInquireClick?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onInquireClick }) => {
  return (
    <article className="bg-white border border-[#E5E1DA] rounded-[3px] overflow-hidden flex flex-col transition-all duration-150 hover:border-[#7A2E3A]/40 hover:shadow-xs group">
      {/* 3:4 Aspect Ratio Product Image */}
      <Link
        to={`/product/${product.slug}`}
        className="block relative aspect-[3/4] bg-[#FAF8F5] overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain p-1 transition-transform duration-200 group-hover:scale-[1.02]"
        />
        {/* Item Code badge on top */}
        <span className="absolute top-2.5 left-2.5 bg-white/95 text-[#1F1F1F] text-[11px] font-mono font-medium px-2 py-0.5 border border-[#E5E1DA] rounded-[2px]">
          {product.itemCode}
        </span>
        {product.newArrival && (
          <span className="absolute top-2.5 right-2.5 bg-[#7A2E3A] text-white text-[10px] font-sans uppercase tracking-wider font-semibold px-2 py-0.5 rounded-[2px]">
            New
          </span>
        )}
      </Link>

      {/* Card Content */}
      <div className="p-4 flex flex-col flex-grow justify-between text-left">
        <div>
          <div className="text-[11px] uppercase tracking-wider font-medium text-[#7A2E3A] mb-1">
            {product.categoryName}
          </div>
          
          <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] leading-snug line-clamp-1 mb-1">
            <Link
              to={`/product/${product.slug}`}
              className="hover:text-[#7A2E3A] transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          <p className="text-xs text-[#6B6B6B] line-clamp-1 mb-3">
            {product.fabric}
          </p>
        </div>

        {/* B2B Specs Row */}
        <div className="pt-3 border-t border-[#E5E1DA] flex flex-wrap items-center justify-between gap-2 mt-auto">
          <div>
            <span className="text-[11px] text-[#6B6B6B] block">Minimum Order</span>
            <span className="text-xs font-semibold text-[#1F1F1F]">{product.moq} pcs/color</span>
          </div>

          <div className="flex gap-2">
            <Link
              to={`/product/${product.slug}`}
              className="border border-[#E5E1DA] hover:border-[#1F1F1F] text-[#1F1F1F] text-xs font-medium px-2.5 py-2 rounded-[2px] transition-colors inline-flex items-center"
            >
              Details
            </Link>
            {onInquireClick ? (
              <button
                type="button"
                onClick={() => onInquireClick(product)}
                className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-xs font-medium px-3 py-2 rounded-[2px] transition-colors inline-flex items-center"
              >
                Inquire
              </button>
            ) : (
              <Link
                to={`/contact?item=${encodeURIComponent(product.itemCode)}&name=${encodeURIComponent(product.name)}`}
                className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-xs font-medium px-3 py-2 rounded-[2px] transition-colors inline-flex items-center"
              >
                Inquire
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

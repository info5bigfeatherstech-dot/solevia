import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InquiryForm } from '../components/InquiryForm';
import { usePageTitle } from '../utils/usePageTitle';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // Find product by slug or fallback to first
  const product = products.find((p) => p.slug === slug) || products[0];
  const [selectedImage, setSelectedImage] = useState(0);

  usePageTitle(
    `${product.name} (${product.itemCode})`,
    `Wholesale export specs for ${product.name} (${product.itemCode}). Fabric: ${product.fabric}. MOQ: ${product.moq} pcs. Request wholesale quotation and counter sample.`
  );

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      {/* Top Breadcrumbs Bar */}
      <div className="bg-white border-b border-[#E5E1DA] py-4">
        <div className="container-b2b text-left">
          <Breadcrumbs
            items={[
              { label: 'Categories', path: '/categories' },
              { label: product.categoryName, path: `/category/${product.categoryId}` },
              { label: product.itemCode },
            ]}
          />
        </div>
      </div>

      <div className="container-b2b mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* ========================================================
              LEFT COLUMN: IMAGE GALLERY (5 COLS)
              - 3:4 Aspect Ratio
              - Main photo display
              - Thumbnails row
             ======================================================== */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-[#E5E1DA] p-2 rounded-[3px]">
              <div className="relative aspect-[3/4] bg-[#FAF8F5] overflow-hidden rounded-[2px]">
                <img
                  src={product.images[selectedImage] || product.images[0]}
                  alt={`${product.name} - View ${selectedImage + 1}`}
                  className="w-full h-full object-contain p-1.5"
                />
                <span className="absolute top-3 left-3 bg-white/95 text-[#1F1F1F] text-xs font-mono font-medium px-2.5 py-1 border border-[#E5E1DA] rounded-[2px]">
                  Item Code: {product.itemCode}
                </span>
                <span className="absolute bottom-3 right-3 bg-black/60 text-white text-[11px] px-2 py-0.5 rounded-[2px]">
                  Sample Ratio 1:1
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 sm:w-20 aspect-[3/4] bg-[#FAF8F5] rounded-[2px] overflow-hidden border-2 transition-colors ${
                      selectedImage === idx ? 'border-[#7A2E3A]' : 'border-[#E5E1DA] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-contain p-0.5"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Export Packing Notes */}
            <div className="bg-white border border-[#E5E1DA] p-4 text-left rounded-[3px] space-y-2 text-xs text-[#6B6B6B]">
              <strong className="text-[#1F1F1F] block text-sm">Packing &amp; Shipment Standards:</strong>
              <p>&bull; 1 piece per protective polybag with barcode sticker.</p>
              <p>&bull; Standard 7-ply export carton with moisture desiccant bags.</p>
              <p>&bull; Custom hanger packing and branded carton tape upon request.</p>
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN: PRODUCT DETAILS & SPECS (7 COLS)
             ======================================================== */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Header info */}
            <div className="bg-white border border-[#E5E1DA] p-4 sm:p-6 md:p-8 rounded-[3px] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
                  {product.categoryName} &bull; Export Line
                </span>
                <span className="font-mono text-xs bg-[#FAF8F5] border border-[#E5E1DA] px-2.5 py-1 text-[#1F1F1F] rounded-[2px]">
                  SKU: {product.itemCode}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#1F1F1F] leading-tight">
                {product.name}
              </h1>

              {/* Price display: strictly "Price on request" */}
              <div className="pt-2 pb-3 border-y border-[#E5E1DA] flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="text-xs text-[#6B6B6B] block">Commercial Pricing</span>
                  <span className="font-serif text-2xl font-bold text-[#7A2E3A]">
                    {product.priceDisplay}
                  </span>
                  <span className="text-xs text-[#6B6B6B] block sm:inline sm:ml-2">(FOB / CIF based on order volume)</span>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-[#6B6B6B] block">Minimum Order Quantity</span>
                  <span className="text-base font-semibold text-[#1F1F1F]">{product.moq} pcs / color</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-xs uppercase tracking-wider font-semibold text-[#1F1F1F] mb-1.5">
                  Garment Construction &amp; Description
                </h2>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Commercial Specs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-3 rounded-[2px]">
                  <span className="text-[11px] text-[#6B6B6B] block">Fabric Composition</span>
                  <span className="text-xs font-semibold text-[#1F1F1F]">{product.composition}</span>
                </div>
                <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-3 rounded-[2px]">
                  <span className="text-[11px] text-[#6B6B6B] block">Bulk Lead Time</span>
                  <span className="text-xs font-semibold text-[#1F1F1F]">{product.leadTime}</span>
                </div>
              </div>

              {/* Colorways */}
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1F1F1F] block mb-2">
                  Available Colorways ({product.colors.length})
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color, idx) => (
                    <span
                      key={idx}
                      className="bg-[#FAF8F5] border border-[#E5E1DA] text-xs text-[#1F1F1F] px-2.5 py-1 rounded-[2px]"
                    >
                      {color}
                    </span>
                  ))}
                  <span className="bg-white border border-dashed border-[#7A2E3A]/60 text-xs text-[#7A2E3A] px-2.5 py-1 rounded-[2px]">
                    + Custom Pantone Matching
                  </span>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1F1F1F] block mb-2">
                  Standard Size Range (US / UK / EU Graded)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((sz, idx) => (
                    <span
                      key={idx}
                      className="bg-white border border-[#E5E1DA] text-xs font-medium text-[#1F1F1F] px-3 py-1 rounded-[2px]"
                    >
                      {sz}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-[#6B6B6B] mt-1.5">
                  Custom size ratios and extended plus-size grading available upon request.
                </p>
              </div>

              {/* Technical Specifications Table */}
              <div className="pt-2">
                <h3 className="text-xs uppercase tracking-wider font-semibold text-[#1F1F1F] mb-2">
                  Manufacturing Specifications
                </h3>
                <div className="border border-[#E5E1DA] rounded-[2px] overflow-x-auto text-xs">
                  <table className="w-full text-left">
                    <tbody>
                      {product.specifications.map((spec, sIdx) => (
                        <tr
                          key={sIdx}
                          className={sIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5]'}
                        >
                          <td className="py-2.5 px-3 font-medium text-[#1F1F1F] border-b border-[#E5E1DA] w-2/5 sm:w-1/3">
                            {spec.label}
                          </td>
                          <td className="py-2.5 px-3 text-[#6B6B6B] border-b border-[#E5E1DA] break-words">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* ========================================================
                PREFILLED INQUIRY FORM SECTION
                - Inquiry form prefilled with product name and item code
               ======================================================== */}
            <div id="inquiry-form-section" className="bg-white border border-[#E5E1DA] p-4 sm:p-6 md:p-8 rounded-[3px] space-y-4">
              <div className="border-b border-[#E5E1DA] pb-3">
                <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
                  Direct Factory Pricing
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#1F1F1F] mt-1">
                  Request Quotation for {product.itemCode}
                </h2>
                <p className="text-xs text-[#6B6B6B] mt-1">
                  Submit your quantity target and shipping destination. Our export team responds within 24 hours with FOB/CIF rate sheet and sample options.
                </p>
              </div>

              <InquiryForm
                initialProductInterest={`${product.itemCode} – ${product.name}`}
                initialQuantity={`${product.moq} pcs`}
                sourceContext={`Product Detail: ${product.itemCode}`}
                isCompact={false}
              />
            </div>

          </div>

        </div>

        {/* Back Link */}
        <div className="mt-12 text-left">
          <Link
            to={`/category/${product.categoryId}`}
            className="text-xs font-semibold text-[#7A2E3A] hover:underline"
          >
            &larr; Back to {product.categoryName} Collection
          </Link>
        </div>
      </div>
    </div>
  );
};

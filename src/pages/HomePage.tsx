import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import {
  keyFacts,
  whyWorkPoints,
  orderSteps,
  fabricTypes,
  customizationOptions,
  exportMarkets,
  certifications,
  faqList,
} from '../data/factoryInfo';
import { CategoryCard } from '../components/CategoryCard';
import { ProductCard } from '../components/ProductCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { InquiryForm } from '../components/InquiryForm';
import { usePageTitle } from '../utils/usePageTitle';

export const HomePage: React.FC = () => {
  usePageTitle(
    'Women’s Dresses Wholesale & B2B Export Manufacturer',
    'Certified direct export manufacturer of women’s dresses. Low MOQ 100 pcs, private label OEM/ODM, global freight shipping to US, EU, UK, and GCC.'
  );

  // 8 featured / new arrivals for homepage
  const featuredProducts = products.slice(0, 8);

  return (
    <div>
      {/* ========================================================
          SECTION 2: HERO
          - One strong, plain headline
          - Short supporting line
          - Two buttons ("View Categories", "Request a Quote")
          - Large photo on one side
          - No gradients, no floating shapes
         ======================================================== */}
      <section className="bg-white border-b border-[#E5E1DA] py-12 md:py-20">
        <div className="container-b2b">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Column: Headline, subtext, action buttons */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-block bg-[#FAF8F5] border border-[#E5E1DA] px-3 py-1 text-xs uppercase tracking-wider font-semibold text-[#7A2E3A] rounded-[2px]">
                Direct Manufacturer &bull; Wholesale &amp; Private Label
              </div>

              <h1 className="font-serif text-[clamp(1.85rem,4.5vw,3rem)] font-bold text-[#1F1F1F] leading-[1.08] tracking-tight">
                Women's Dresses, Made for Export
              </h1>

              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed max-w-2xl">
                Wholesale dress manufacturing for retailers, boutiques, and apparel importers worldwide.
                We provide private label OEM/ODM production, reliable 25-day delivery timelines, and direct ocean or air freight.
              </p>

              {/* Two buttons: solid accent and outlined */}
              <div className="pt-2 flex flex-wrap gap-3 sm:gap-4 items-center">
                <Link
                  to="/categories"
                  className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium px-5 sm:px-6 py-3 sm:py-3.5 rounded-[2px] transition-colors text-center"
                >
                  View Categories
                </Link>

                <Link
                  to="/contact"
                  className="border border-[#7A2E3A] hover:bg-[#FAF8F5] text-[#7A2E3A] text-sm font-medium px-5 sm:px-6 py-3 sm:py-3.5 rounded-[2px] transition-colors text-center"
                >
                  Request a Quote
                </Link>
              </div>

              <div className="pt-4 border-t border-[#E5E1DA] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#6B6B6B]">
                <span>&bull; Minimum Order: 100 pcs/color</span>
                <span>&bull; Lead Time: 20–30 days</span>
                <span>&bull; Terms: FOB / CIF / EXW</span>
              </div>
            </div>

            {/* Right Column: Large Photo on one side */}
            <div className="lg:col-span-5">
              <div className="relative border border-[#E5E1DA] bg-[#FAF8F5] p-2 rounded-[3px]">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80"
                  alt="Women's dress export manufacturing and styling showcase"
                  className="w-full aspect-[4/5] object-cover object-center rounded-[2px]"
                  loading="eager"
                />
                <div className="mt-2 text-left px-1 py-1 flex flex-wrap justify-between items-center gap-1 sm:gap-2 text-xs text-[#6B6B6B]">
                  <span>Export Line: SS/25 Dress Collection</span>
                  <span className="font-mono text-[#1F1F1F]">ISO 9001 / BSCI Audited</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: KEY FACTS BAR
          - 4 simple items
         ======================================================== */}
      <section className="bg-[#FAF8F5] border-b border-[#E5E1DA] py-8">
        <div className="container-b2b">
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-left">
            {keyFacts.map((fact, index) => (
              <div
                key={index}
                className="bg-white border border-[#E5E1DA] p-4 rounded-[2px]"
              >
                <div className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#7A2E3A]">
                  {fact.value}
                </div>
                <div className="text-sm font-semibold text-[#1F1F1F] mt-1">
                  {fact.label}
                </div>
                <div className="text-xs text-[#6B6B6B] mt-1">
                  {fact.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: PRODUCT CATEGORIES
          - Grid of 6–8 category cards
          - Image, name, "View collection" link
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#E5E1DA]">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
                Product Ranges
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] mt-1">
                Wholesale Dress Categories
              </h2>
              <p className="text-sm text-[#6B6B6B] mt-2 max-w-2xl">
                Browse our core production categories for international retailers. Custom silhouettes and variations available across all lines.
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Link
                to="/categories"
                className="text-sm font-medium text-[#7A2E3A] hover:underline"
              >
                View all categories &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.slice(0, 8).map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: FEATURED / NEW ARRIVALS
          - 8 product cards (image, name, fabric, MOQ, "Inquire" button)
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#E5E1DA]">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
                Export Ready Styles
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] mt-1">
                Featured &amp; New Arrivals
              </h2>
              <p className="text-sm text-[#6B6B6B] mt-2 max-w-2xl">
                Selected production styles ready for immediate sampling or custom OEM colorway production.
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <span className="inline-block text-xs text-[#6B6B6B] bg-white border border-[#E5E1DA] px-3 py-1.5 rounded-[2px]">
                Wholesale MOQ: 100 pcs/color
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: WHY WORK WITH US
          - 4–6 points (OEM/ODM, low MOQ, QC, on-time shipping, custom sizing, sample service)
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="mb-10 pb-4 border-b border-[#E5E1DA]">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Manufacturing Advantages
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] mt-1">
              Why Overseas Buyers Partner with Us
            </h2>
            <p className="text-sm text-[#6B6B6B] mt-2 max-w-2xl">
              We operate as a direct factory, eliminating middleman markups while providing institutional export quality and transparent communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyWorkPoints.map((point) => (
              <div
                key={point.id}
                className="bg-[#FAF8F5] border border-[#E5E1DA] p-6 rounded-[2px] flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1F1F1F] mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed mb-4">
                    {point.description}
                  </p>
                </div>
                <ul className="border-t border-[#E5E1DA] pt-4 space-y-2 text-xs text-[#1F1F1F]">
                  {point.bulletPoints.map((bp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#7A2E3A] font-bold">&bull;</span>
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: HOW TO ORDER
          - 4–5 numbered steps (Inquiry → Sample → Approval → Production → Shipping)
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="mb-10 pb-4 border-b border-[#E5E1DA]">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Standard Operating Procedure
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] mt-1">
              How to Place an Export Order
            </h2>
            <p className="text-sm text-[#6B6B6B] mt-2 max-w-2xl">
              A transparent, 5-stage export milestone protocol from initial inquiry to final port release.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {orderSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white border border-[#E5E1DA] p-5 rounded-[2px] flex flex-col justify-between"
              >
                <div>
                  <div className="text-2xl font-serif font-bold text-[#7A2E3A] mb-2">
                    0{step.step}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] leading-snug mb-2">
                    {step.title}
                  </h3>
                  <div className="inline-block bg-[#FAF8F5] border border-[#E5E1DA] text-[11px] text-[#7A2E3A] font-medium px-2 py-0.5 rounded-[2px] mb-3">
                    {step.leadTime}
                  </div>
                  <p className="text-xs text-[#6B6B6B] leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E1DA] text-[11px] text-[#1F1F1F] font-medium">
                  {step.buyerAction}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: FABRICS & CUSTOMIZATION
          - Short block with fabric types and options (prints, sizes, labels, packaging)
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="mb-10 pb-4 border-b border-[#E5E1DA]">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Materials &amp; Private Label Services
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] mt-1">
              Fabrics &amp; Customization Capabilities
            </h2>
            <p className="text-sm text-[#6B6B6B] mt-2 max-w-2xl">
              We source directly from certified textile mills. Every dress can be customized with your brand trims, prints, and packaging specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Fabric Types Column */}
            <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-6 rounded-[2px]">
              <h3 className="font-serif text-2xl font-semibold text-[#1F1F1F] mb-4">
                Core Fabric Substrates
              </h3>
              <div className="space-y-4">
                {fabricTypes.map((fab, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E1DA] p-4 rounded-[2px]">
                    <h4 className="text-sm font-semibold text-[#1F1F1F] mb-1">
                      {fab.category}
                    </h4>
                    <p className="text-xs text-[#7A2E3A] font-medium mb-1.5">
                      {fab.materials.join(' &bull; ')}
                    </p>
                    <p className="text-xs text-[#6B6B6B]">
                      {fab.features}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Customization Options Column */}
            <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-6 rounded-[2px]">
              <h3 className="font-serif text-2xl font-semibold text-[#1F1F1F] mb-4">
                Private Label Customization Options
              </h3>
              <div className="space-y-4">
                {customizationOptions.map((opt, idx) => (
                  <div key={idx} className="bg-white border border-[#E5E1DA] p-4 rounded-[2px]">
                    <h4 className="text-sm font-semibold text-[#1F1F1F] mb-1">
                      {opt.title}
                    </h4>
                    <p className="text-xs text-[#6B6B6B] mb-2 leading-relaxed">
                      {opt.description}
                    </p>
                    <div className="pt-2 border-t border-[#E5E1DA] flex flex-wrap gap-2">
                      {opt.capabilities.map((cap, cIdx) => (
                        <span
                          key={cIdx}
                          className="bg-[#FAF8F5] text-[11px] text-[#1F1F1F] border border-[#E5E1DA] px-2 py-0.5 rounded-[2px]"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 9: EXPORT MARKETS / SHIPPING
          - List of regions served and shipping terms (FOB, CIF, EXW)
          - Shown as simple text, NO map animation
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="mb-10 pb-4 border-b border-[#E5E1DA]">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Worldwide Logistics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] mt-1">
              Export Destinations &amp; Shipping Terms
            </h2>
            <p className="text-sm text-[#6B6B6B] mt-2 max-w-2xl">
              We ship full container loads (FCL), loose cargo (LCL), and urgent air freight shipments under Incoterms 2020 rules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {exportMarkets.map((mkt, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E5E1DA] p-5 rounded-[2px] flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] mb-2">
                    {mkt.region}
                  </h3>
                  <p className="text-xs text-[#6B6B6B] leading-relaxed mb-3">
                    {mkt.ports}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E5E1DA] space-y-2">
                  <div className="text-[11px] text-[#6B6B6B]">
                    <strong>Transit Time:</strong> {mkt.transitTimeEstimate}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {mkt.terms.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="bg-[#FAF8F5] text-[10px] font-mono text-[#7A2E3A] border border-[#E5E1DA] px-1.5 py-0.5 rounded-[2px]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Simple plain text summary box */}
          <div className="mt-8 bg-white border border-[#E5E1DA] p-5 rounded-[2px] text-xs text-[#6B6B6B] leading-relaxed">
            <strong className="text-[#1F1F1F] block text-sm mb-1">Standard Documentation Issued for Customs:</strong>
            Commercial Invoice (signed/stamped), Packing List with gross/net carton weights and CBM, Certificate of Origin (COO), Bill of Lading (Clean on Board), GSP Form A (where eligible), and Mill Test Certificates for fabric composition.
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 10: CERTIFICATIONS / COMPLIANCE
          - Simple row of badge placeholders (ISO, BSCI, OEKO-TEX, Sedex)
         ======================================================== */}
      <section className="py-12 bg-white border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Audited Standards
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1F1F] mt-1">
              Factory Certifications &amp; Ethical Compliance
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="border border-[#E5E1DA] bg-[#FAF8F5] p-5 rounded-[2px] text-left"
              >
                <div className="font-mono text-sm font-bold text-[#7A2E3A] tracking-wider mb-1">
                  {cert.code}
                </div>
                <div className="text-xs font-semibold text-[#1F1F1F] mb-1">
                  {cert.title}
                </div>
                <p className="text-[11px] text-[#6B6B6B] leading-relaxed">
                  {cert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 11: FAQ
          - Accordion with 5–6 buyer questions (MOQ, sample time, lead time, payment terms, shipping, customization)
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-[#FAF8F5] border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="mb-10 pb-4 border-b border-[#E5E1DA] max-w-3xl">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Buyer Guidelines
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] mt-1">
              Frequently Asked Questions by Importers
            </h2>
            <p className="text-sm text-[#6B6B6B] mt-2">
              Common operational questions regarding minimums, sampling turnaround, contracts, and export terms.
            </p>
          </div>

          <div className="max-w-3xl">
            <FaqAccordion items={faqList} />
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 12: INQUIRY CTA SECTION WITH SHORT FORM
          - Name, company, country, email, product interest, message
         ======================================================== */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#E5E1DA]">
        <div className="container-b2b text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
                Direct Factory Quotation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F1F1F] leading-tight">
                Send an Export Inquiry
              </h2>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                Provide your requirements below. Our export merchandising team reviews tech packs, estimates fabric consumption, and returns an itemized FOB or CIF quotation within 24 hours.
              </p>

              <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-5 rounded-[2px] space-y-3 text-xs text-[#6B6B6B]">
                <div>
                  <strong className="text-[#1F1F1F] block mb-0.5">What Happens Next?</strong>
                  1. Merchandiser reviews your style &amp; target quantities.<br />
                  2. We provide cost sheet (FOB/CIF) &amp; fabric swatch options.<br />
                  3. Proto sample constructed upon quote confirmation.
                </div>
                <div className="pt-2 border-t border-[#E5E1DA]">
                  <strong className="text-[#1F1F1F]">Confidentiality:</strong> We sign Mutual Non-Disclosure Agreements (NDAs) to protect your proprietary silhouettes and artwork.
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#E5E1DA] p-4 sm:p-6 md:p-8 rounded-[3px]">
              <InquiryForm
                initialProductInterest="General Dress Export Catalog / SS-25 Lines"
                sourceContext="Homepage Bottom CTA"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

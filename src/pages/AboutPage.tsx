import React from 'react';
import { Link } from 'react-router-dom';
import { companyDetails, keyFacts, certifications } from '../data/factoryInfo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageTitle } from '../utils/usePageTitle';

export const AboutPage: React.FC = () => {
  usePageTitle(
    'About Our Export Factory & Infrastructure',
    'Learn about Solevia Exports. Founded in 2006, delivering 120,000 dresses monthly to retail chains, boutiques, and private label apparel brands worldwide.'
  );

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      {/* Top Header Banner */}
      <div className="bg-white border-b border-[#E5E1DA] py-8">
        <div className="container-b2b text-left">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          
          <div className="mt-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Corporate Profile
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1F1F1F] mt-1">
              About Solevia Exports
            </h1>
            <p className="text-sm sm:text-base text-[#6B6B6B] mt-2 max-w-3xl leading-relaxed">
              Founded in {companyDetails.establishedYear}, we operate as a direct garment export manufacturer specializing in women's dresses for overseas department stores, multi-brand boutiques, and private label fashion lines.
            </p>
          </div>
        </div>
      </div>

      <div className="container-b2b mt-10 space-y-12 text-left">
        {/* Section 1: Overview & Facility Details */}
        <section className="bg-white border border-[#E5E1DA] p-6 sm:p-10 rounded-[3px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
                Manufacturing Background
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1F1F]">
                Institutional Production Built for Global Export
              </h2>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                Operating from our modernized industrial compound located in the Apparel Export Zone, our factory houses 4 specialized sewing lines dedicated solely to dresses: woven daywear, structured office wear, flowing georgette maxis, and occasion evening dresses.
              </p>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                Unlike domestic jobber units, our facility is engineered specifically for export compliance. We maintain in-house fabric testing labs, digitized pattern grading stations, computerized laser fabric cutting tables, and needle-detection conveyor systems.
              </p>

              <div className="pt-3 border-t border-[#E5E1DA] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <strong className="text-[#1F1F1F] block">Registered Entity:</strong>
                  {companyDetails.legalName}
                </div>
                <div>
                  <strong className="text-[#1F1F1F] block">Export Code:</strong>
                  {companyDetails.iecCode}
                </div>
                <div>
                  <strong className="text-[#1F1F1F] block">Nearest Major Port:</strong>
                  {companyDetails.portOfLoading}
                </div>
                <div>
                  <strong className="text-[#1F1F1F] block">Production Lines:</strong>
                  4 Dedicated Dress Lines (120,000 Pcs/Mo)
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#E5E1DA] p-2 bg-[#FAF8F5] rounded-[2px]">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=80"
                  alt="Garment factory floor and pattern cutting station"
                  className="w-full aspect-[4/3] object-cover rounded-[2px]"
                />
                <p className="text-[11px] text-[#6B6B6B] mt-2 px-1">
                  Pattern drafting, sampling studio &amp; primary sewing unit floor.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Key Operational Metrics */}
        <section className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {keyFacts.map((fact, idx) => (
            <div key={idx} className="bg-white border border-[#E5E1DA] p-4 sm:p-5 rounded-[2px]">
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#7A2E3A]">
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
        </section>

        {/* Section 3: Principles & Business Ethics */}
        <section className="bg-white border border-[#E5E1DA] p-6 sm:p-10 rounded-[3px]">
          <div className="mb-6 border-b border-[#E5E1DA] pb-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Operational Guidelines
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1F1F] mt-1">
              Core Commercial Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-5 rounded-[2px]">
              <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] mb-2">
                1. Transparent Cost Engineering
              </h3>
              <p className="text-xs text-[#6B6B6B] leading-relaxed">
                We provide open-book cost sheets detailing raw fabric meterage, trim costs, cutting/making (CM) charges, and export freight. No hidden charges or unexpected mid-production surcharges.
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-5 rounded-[2px]">
              <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] mb-2">
                2. Design Confidentiality
              </h3>
              <p className="text-xs text-[#6B6B6B] leading-relaxed">
                Overseas clients retain 100% intellectual property ownership of customized silhouettes, CAD patterns, and exclusive repeat prints. We never display or re-sell your proprietary designs to other buyers.
              </p>
            </div>

            <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-5 rounded-[2px]">
              <h3 className="font-serif text-lg font-semibold text-[#1F1F1F] mb-2">
                3. Ethical Labor &amp; Safety
              </h3>
              <p className="text-xs text-[#6B6B6B] leading-relaxed">
                Strict adherence to international labor standards. Regulated working hours, competitive compensation, full health benefits, well-ventilated workspaces, and zero tolerated child or forced labor.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Certifications Row */}
        <section className="bg-white border border-[#E5E1DA] p-6 sm:p-8 rounded-[3px]">
          <h3 className="font-serif text-xl font-semibold text-[#1F1F1F] mb-4">
            Audited Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((c, i) => (
              <div key={i} className="border border-[#E5E1DA] bg-[#FAF8F5] p-4 rounded-[2px]">
                <span className="font-mono text-xs font-bold text-[#7A2E3A] block">{c.code}</span>
                <span className="text-xs font-semibold text-[#1F1F1F] block mt-1">{c.title}</span>
                <span className="text-[11px] text-[#6B6B6B] block mt-1">{c.description}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#FAF8F5] border border-[#E5E1DA] p-5 sm:p-8 rounded-[3px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#1F1F1F]">
              Ready to Discuss Your Seasonal Dress Production?
            </h3>
            <p className="text-xs text-[#6B6B6B] mt-1">
              Contact our sales desk or schedule an in-person visit to our showroom and factory lines.
            </p>
          </div>
          <Link
            to="/contact"
            className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium px-6 py-3 rounded-[2px] transition-colors shrink-0"
          >
            Contact Merchandising Desk
          </Link>
        </section>
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { companyDetails } from '../data/factoryInfo';
import { categories } from '../data/categories';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F5F1EA] border-t border-[#E5E1DA] text-[#1F1F1F] pt-14 pb-10">
      <div className="container-b2b">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-12 border-b border-[#E5E1DA]">
          
          {/* Column 1: Company Profile (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <Link to="/" onClick={scrollToTop} className="inline-block">
                <span className="font-serif text-2xl font-bold tracking-tight text-[#1F1F1F] block">
                  SOLEVIA EXPORTS
                </span>
                <span className="text-xs uppercase tracking-widest font-sans font-medium text-[#6B6B6B]">
                  B2B Wholesale & Export Supplier
                </span>
              </Link>
            </div>
            <p className="text-sm text-[#6B6B6B] leading-relaxed max-w-md">
              Direct manufacturer and export supplier of contemporary, casual, and formal women's dresses.
              Serving boutique chains, wholesale importers, and department stores across Europe, North America, the Middle East, and Oceania since {companyDetails.establishedYear}.
            </p>
            <div className="text-xs text-[#6B6B6B] space-y-1 bg-[#FAF8F5] p-3 border border-[#E5E1DA] rounded-[2px] max-w-md">
              <p><strong className="text-[#1F1F1F]">Export Registration:</strong> {companyDetails.iecCode}</p>
              <p><strong className="text-[#1F1F1F]">Primary Seaport:</strong> {companyDetails.portOfLoading}</p>
              <p><strong className="text-[#1F1F1F]">Standard Terms:</strong> FOB, CIF, EXW | AQL 2.5 Inspection</p>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#1F1F1F]">Company</h4>
            <ul className="space-y-2 text-sm text-[#6B6B6B]">
              <li>
                <Link to="/" onClick={scrollToTop} className="hover:text-[#7A2E3A] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={scrollToTop} className="hover:text-[#7A2E3A] transition-colors">
                  About Our Factory
                </Link>
              </li>
              <li>
                <Link to="/manufacturing" onClick={scrollToTop} className="hover:text-[#7A2E3A] transition-colors">
                  Manufacturing & Quality
                </Link>
              </li>
              <li>
                <Link to="/categories" onClick={scrollToTop} className="hover:text-[#7A2E3A] transition-colors">
                  Export Catalogue
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop} className="hover:text-[#7A2E3A] transition-colors">
                  Request a Quotation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Dress Categories */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#1F1F1F]">Dress Collections</h4>
            <ul className="space-y-2 text-sm text-[#6B6B6B]">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.slug}`}
                    onClick={scrollToTop}
                    className="hover:text-[#7A2E3A] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/categories" onClick={scrollToTop} className="text-[#7A2E3A] text-xs font-semibold hover:underline">
                  View All Collections &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Inquiries */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#1F1F1F]">Export Inquiries</h4>
            <div className="text-sm text-[#6B6B6B] space-y-2.5">
              <p>
                <strong className="text-[#1F1F1F] block">Factory & Showroom:</strong>
                {companyDetails.headquarters}
                <br />
                {companyDetails.cityCountry}
              </p>
              <p>
                <strong className="text-[#1F1F1F] block">Wholesale Email:</strong>
                <a href={`mailto:${companyDetails.email}`} className="text-[#7A2E3A] hover:underline break-all">
                  {companyDetails.email}
                </a>
              </p>
              <p>
                <strong className="text-[#1F1F1F] block">Phone / WhatsApp:</strong>
                {companyDetails.whatsapp}
              </p>
              <p className="text-xs text-[#6B6B6B]">
                {companyDetails.workingHours}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright & export notice */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left text-xs text-[#6B6B6B] gap-3">
          <p>
            &copy; {new Date().getFullYear()} {companyDetails.legalName}. All rights reserved. B2B wholesale trade only.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-1">
            <span>Incoterms: FOB / CIF / EXW</span>
            <span>Commercial Invoicing in USD / EUR / GBP</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

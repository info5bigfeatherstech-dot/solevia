import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { companyDetails } from '../data/factoryInfo';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Categories', path: '/categories' },
    { label: 'About Us', path: '/about' },
    { label: 'Manufacturing & Quality', path: '/manufacturing' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E5E1DA]">
      {/* Top operational notice bar for international wholesale buyers */}
      <div className="bg-[#FAF8F5] border-b border-[#E5E1DA] text-[12px] text-[#6B6B6B] py-1.5 hidden md:block">
        <div className="container-b2b flex justify-between items-center">
          <div>
            <span>Direct Export Manufacturer | Port: {companyDetails.portOfLoading} | {companyDetails.iecCode}</span>
          </div>
          <div className="flex gap-4">
            <span>WhatsApp / WeChat: {companyDetails.whatsapp}</span>
            <span>Sales: {companyDetails.email}</span>
          </div>
        </div>
      </div>

      <div className="container-b2b flex items-center justify-between h-20">
        {/* Logo Text on the left */}
        <Link to="/" onClick={handleLinkClick} className="flex flex-col group text-left">
          <span className="font-serif text-2xl font-bold tracking-tight text-[#1F1F1F]">
            SOLEVIA EXPORTS
          </span>
          <span className="text-[11px] uppercase tracking-widest font-sans font-medium text-[#6B6B6B]">
            B2B Wholesale & Export
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={handleLinkClick}
                className={`text-sm font-medium transition-colors duration-150 py-1 ${
                  isActive
                    ? 'text-[#7A2E3A] border-b-2 border-[#7A2E3A]'
                    : 'text-[#1F1F1F] hover:text-[#7A2E3A]'
                }`}
              >
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Request a Quote CTA button on the right */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            to="/contact"
            onClick={handleLinkClick}
            className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium px-5 py-2.5 rounded-[3px] transition-colors duration-150"
          >
            Request a Quote
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center gap-2">
          <Link
            to="/contact"
            onClick={handleLinkClick}
            className="bg-[#7A2E3A] text-white text-xs font-medium px-3 py-1.5 rounded-[2px]"
          >
            Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#1F1F1F] hover:bg-[#FAF8F5] rounded-[3px] focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-down navigation menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5E1DA] px-6 py-4 shadow-xs">
          <div className="flex flex-col space-y-3 pb-3">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={handleLinkClick}
                  className={`text-base font-medium py-2 transition-colors duration-150 border-b border-[#FAF8F5] ${
                    isActive ? 'text-[#7A2E3A] font-semibold' : 'text-[#1F1F1F]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-2 pb-1">
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="block w-full text-center bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium py-2.5 rounded-[3px] transition-colors"
            >
              Request a Quote
            </Link>
          </div>
          <div className="mt-3 pt-3 border-t border-[#E5E1DA] text-xs text-[#6B6B6B] space-y-1">
            <p>Direct Inquiries: {companyDetails.email}</p>
            <p>WhatsApp / Call: {companyDetails.whatsapp}</p>
          </div>
        </div>
      )}
    </header>
  );
};

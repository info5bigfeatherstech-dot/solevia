import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InquiryForm } from '../components/InquiryForm';
import { companyDetails, exportMarkets } from '../data/factoryInfo';
import { usePageTitle } from '../utils/usePageTitle';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const itemCode = searchParams.get('item');
  const itemName = searchParams.get('name');
  const categoryParam = searchParams.get('category');

  const defaultInterest = itemCode && itemName
    ? `${itemCode} – ${itemName}`
    : categoryParam
    ? `${categoryParam} Export Collection`
    : '';

  usePageTitle(
    'Request an Export Quotation & Factory Contact',
    'Submit wholesale dress inquiries, request FOB/CIF rate sheets, order fit counter-samples, or schedule factory visits with Solevia Exports.'
  );

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      {/* Top Header Banner */}
      <div className="bg-white border-b border-[#E5E1DA] py-8">
        <div className="container-b2b text-left">
          <Breadcrumbs items={[{ label: 'Contact & Request a Quote' }]} />
          
          <div className="mt-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Direct Factory Sales Desk
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1F1F1F] mt-1">
              Contact &amp; Request a Quote
            </h1>
            <p className="text-sm sm:text-base text-[#6B6B6B] mt-2 max-w-3xl leading-relaxed">
              We supply overseas retail buyers, brand directors, and apparel sourcing agencies. Submit your specifications below for an itemized FOB or CIF quotation within 24 hours.
            </p>
          </div>
        </div>
      </div>

      <div className="container-b2b mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Quotation Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E5E1DA] p-4 sm:p-6 md:p-8 rounded-[3px] text-left space-y-4">
            <div className="border-b border-[#E5E1DA] pb-3">
              <h2 className="font-serif text-2xl font-bold text-[#1F1F1F]">
                Wholesale Inquiry Form
              </h2>
              <p className="text-xs text-[#6B6B6B] mt-1">
                Please complete all required fields. Non-disclosure agreements (NDAs) respected for private label sketches and tech packs.
              </p>
            </div>

            <InquiryForm
              initialProductInterest={defaultInterest}
              sourceContext="Dedicated Contact Page"
              isCompact={false}
            />
          </div>

          {/* Right Column: Factory & Commercial Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Contact Details Card */}
            <div className="bg-white border border-[#E5E1DA] p-6 rounded-[3px] space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#1F1F1F] border-b border-[#E5E1DA] pb-2">
                Factory &amp; Export Office
              </h3>

              <div className="space-y-3 text-xs text-[#6B6B6B]">
                <div>
                  <strong className="text-[#1F1F1F] block text-sm mb-0.5">Physical Facility:</strong>
                  {companyDetails.headquarters}<br />
                  {companyDetails.cityCountry}
                </div>

                <div>
                  <strong className="text-[#1F1F1F] block text-sm mb-0.5">Commercial Showroom:</strong>
                  Open to international buyers by advance appointment. Monday – Saturday 09:00 – 18:00 IST.
                </div>

                <div className="pt-2 border-t border-[#E5E1DA] space-y-1">
                  <strong className="text-[#1F1F1F] block mb-0.5">Direct Sales Lines:</strong>
                  <p>Inquiries: <a href={`mailto:${companyDetails.email}`} className="text-[#7A2E3A] hover:underline break-all">{companyDetails.email}</a></p>
                  <p>Operations: <a href={`mailto:${companyDetails.salesEmail}`} className="text-[#7A2E3A] hover:underline break-all">{companyDetails.salesEmail}</a></p>
                  <p>Telephone: {companyDetails.phone}</p>
                  <p>WhatsApp / WeChat: {companyDetails.whatsapp}</p>
                </div>
              </div>
            </div>

            {/* Commercial Export Terms */}
            <div className="bg-white border border-[#E5E1DA] p-6 rounded-[3px] space-y-3 text-xs text-[#6B6B6B]">
              <h3 className="font-serif text-xl font-bold text-[#1F1F1F] border-b border-[#E5E1DA] pb-2">
                Banking &amp; Export Remittance
              </h3>
              <p>
                <strong className="text-[#1F1F1F]">Accepted Payment:</strong> Wire Transfer (T/T), Irrevocable Letter of Credit at Sight (L/C at Sight).
              </p>
              <p>
                <strong className="text-[#1F1F1F]">Export Registration:</strong> {companyDetails.iecCode}. Authorized garment export status.
              </p>
              <p>
                <strong className="text-[#1F1F1F]">Incoterms 2020:</strong> FOB Nhava Sheva / CIF destination seaport / EXW Factory.
              </p>
              <p>
                <strong className="text-[#1F1F1F]">Currency Settlement:</strong> Invoices issued in USD, EUR, or GBP according to buyer bank preference.
              </p>
            </div>

            {/* Freight Overview Card */}
            <div className="bg-white border border-[#E5E1DA] p-6 rounded-[3px] space-y-3 text-xs text-[#6B6B6B]">
              <h3 className="font-serif text-xl font-bold text-[#1F1F1F] border-b border-[#E5E1DA] pb-2">
                Ocean &amp; Air Logistics
              </h3>
              <p>
                Weekly container departures connecting directly to Western Europe, North America, Oceania, and GCC hubs.
              </p>
              <div className="space-y-1.5 pt-1">
                {exportMarkets.map((m, idx) => (
                  <div key={idx} className="flex flex-col min-[400px]:flex-row min-[400px]:justify-between gap-0.5 border-b border-[#FAF8F5] pb-1.5">
                    <span className="text-[#1F1F1F] font-medium">{m.region.split('(')[0]}:</span>
                    <span>{m.transitTimeEstimate.split('|')[0]}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

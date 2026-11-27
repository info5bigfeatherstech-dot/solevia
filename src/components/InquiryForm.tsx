import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import type { InquiryFormData } from '../types';

interface InquiryFormProps {
  initialProductInterest?: string;
  initialQuantity?: string;
  sourceContext?: string;
  isCompact?: boolean;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  initialProductInterest = '',
  initialQuantity = '100 pcs',
  sourceContext = 'Direct Inquiry',
  isCompact = false,
}) => {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    companyName: '',
    country: '',
    email: '',
    phoneWhatsapp: '',
    productInterest: initialProductInterest,
    estimatedQuantity: initialQuantity,
    targetPriceFOB: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof InquiryFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full contact name is required';
    }
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company / boutique name is required';
    }
    if (!formData.country.trim()) {
      newErrors.country = 'Destination country is required for export freight quote';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Business email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    if (!formData.productInterest.trim()) {
      newErrors.productInterest = 'Please specify products or categories of interest';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details on your requirements, sizing, or target dates';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    // Simulate B2B dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      console.log('B2B Export Inquiry Submitted:', {
        ...formData,
        source: sourceContext,
        submittedAt: new Date().toISOString(),
      });
    }, 600);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      companyName: '',
      country: '',
      email: '',
      phoneWhatsapp: '',
      productInterest: initialProductInterest,
      estimatedQuantity: '100 pcs',
      targetPriceFOB: '',
      message: '',
    });
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#E5E1DA] rounded-[3px] p-8 text-left space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E5E1DA] flex items-center justify-center text-[#7A2E3A]">
          <CheckCircle2 size={28} />
        </div>
        <div>
          <h4 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
            Inquiry Dispatched to Export Sales Desk
          </h4>
          <p className="text-sm text-[#6B6B6B] mt-1">
            Thank you, <strong className="text-[#1F1F1F]">{formData.fullName}</strong>. Your wholesale request for{' '}
            <strong className="text-[#1F1F1F]">{formData.productInterest}</strong> has been logged.
          </p>
        </div>

        <div className="bg-[#FAF8F5] border border-[#E5E1DA] p-4 text-xs text-[#6B6B6B] space-y-1 rounded-[2px]">
          <p><strong>Destination:</strong> {formData.country} | <strong>Quantity Target:</strong> {formData.estimatedQuantity || 'N/A'}</p>
          <p><strong>Response Timeframe:</strong> Our merchandising team issues itemized FOB/CIF quotations within 24 hours.</p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="border border-[#7A2E3A] text-[#7A2E3A] hover:bg-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-[2px] transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium text-[#1F1F1F] mb-1">
            Full Name <span className="text-[#7A2E3A]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="e.g. Eleanor Vance"
            className={`w-full bg-white border ${
              errors.fullName ? 'border-red-500' : 'border-[#E5E1DA]'
            } px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]`}
          />
          {errors.fullName && (
            <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.fullName}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="companyName" className="block text-xs font-medium text-[#1F1F1F] mb-1">
            Company / Retail Store <span className="text-[#7A2E3A]">*</span>
          </label>
          <input
            id="companyName"
            type="text"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="e.g. Vance Apparel Ltd."
            className={`w-full bg-white border ${
              errors.companyName ? 'border-red-500' : 'border-[#E5E1DA]'
            } px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]`}
          />
          {errors.companyName && (
            <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.companyName}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-[#1F1F1F] mb-1">
            Work Email Address <span className="text-[#7A2E3A]">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="buyer@vanceapparel.com"
            className={`w-full bg-white border ${
              errors.email ? 'border-red-500' : 'border-[#E5E1DA]'
            } px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]`}
          />
          {errors.email && (
            <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.email}
            </p>
          )}
        </div>

        {/* Destination Country */}
        <div>
          <label htmlFor="country" className="block text-xs font-medium text-[#1F1F1F] mb-1">
            Destination Country / Port <span className="text-[#7A2E3A]">*</span>
          </label>
          <input
            id="country"
            type="text"
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            placeholder="e.g. United States, Germany, UAE"
            className={`w-full bg-white border ${
              errors.country ? 'border-red-500' : 'border-[#E5E1DA]'
            } px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]`}
          />
          {errors.country && (
            <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.country}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Product Interest */}
        <div>
          <label htmlFor="productInterest" className="block text-xs font-medium text-[#1F1F1F] mb-1">
            Product Code / Interest <span className="text-[#7A2E3A]">*</span>
          </label>
          <input
            id="productInterest"
            type="text"
            value={formData.productInterest}
            onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
            placeholder="e.g. LD-CS-2401, Linen Maxi Dresses"
            className={`w-full bg-white border ${
              errors.productInterest ? 'border-red-500' : 'border-[#E5E1DA]'
            } px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]`}
          />
          {errors.productInterest && (
            <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
              <AlertCircle size={12} /> {errors.productInterest}
            </p>
          )}
        </div>

        {/* Estimated Quantity */}
        <div>
          <label htmlFor="estimatedQuantity" className="block text-xs font-medium text-[#1F1F1F] mb-1">
            Estimated Order Volume
          </label>
          <select
            id="estimatedQuantity"
            value={formData.estimatedQuantity}
            onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
            className="w-full bg-white border border-[#E5E1DA] px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]"
          >
            <option value="100 - 250 pcs (Sample / Trial)">100 – 250 pcs (Trial Order)</option>
            <option value="250 - 500 pcs">250 – 500 pcs</option>
            <option value="500 - 1,500 pcs">500 – 1,500 pcs</option>
            <option value="2,000+ pcs (Full Container / Repeat)">2,000+ pcs (Container Order)</option>
          </select>
        </div>
      </div>

      {!isCompact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phoneWhatsapp" className="block text-xs font-medium text-[#1F1F1F] mb-1">
              WhatsApp / Direct Phone (Optional)
            </label>
            <input
              id="phoneWhatsapp"
              type="text"
              value={formData.phoneWhatsapp}
              onChange={(e) => setFormData({ ...formData, phoneWhatsapp: e.target.value })}
              placeholder="+1 (555) 019-2834"
              className="w-full bg-white border border-[#E5E1DA] px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]"
            />
          </div>
          <div>
            <label htmlFor="targetPriceFOB" className="block text-xs font-medium text-[#1F1F1F] mb-1">
              Target FOB Price per Piece (Optional)
            </label>
            <input
              id="targetPriceFOB"
              type="text"
              value={formData.targetPriceFOB}
              onChange={(e) => setFormData({ ...formData, targetPriceFOB: e.target.value })}
              placeholder="e.g. $14.50 - $18.00 USD"
              className="w-full bg-white border border-[#E5E1DA] px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]"
            />
          </div>
        </div>
      )}

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-xs font-medium text-[#1F1F1F] mb-1">
          Detailed Requirements / Specs <span className="text-[#7A2E3A]">*</span>
        </label>
        <textarea
          id="message"
          rows={isCompact ? 3 : 4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="State fabric preference, custom branding requirements, target delivery season, or ask for counter sample information..."
          className={`w-full bg-white border ${
            errors.message ? 'border-red-500' : 'border-[#E5E1DA]'
          } px-3 py-2 text-sm text-[#1F1F1F] rounded-[2px] focus:outline-none focus:border-[#7A2E3A]`}
        />
        {errors.message && (
          <p className="text-[11px] text-red-600 mt-1 flex items-center gap-1">
            <AlertCircle size={12} /> {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#7A2E3A] hover:bg-[#63242E] disabled:opacity-75 text-white font-medium text-sm py-3 px-6 rounded-[2px] transition-colors"
        >
          {isSubmitting ? 'Transmitting Inquiry...' : 'Submit Wholesale Inquiry'}
        </button>
        <p className="text-[11px] text-[#6B6B6B] mt-2 text-center">
          Guaranteed 24-hour response by dedicated export merchandiser. Non-disclosure agreements respected.
        </p>
      </div>
    </form>
  );
};

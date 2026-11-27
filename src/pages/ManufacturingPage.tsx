import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { certifications } from '../data/factoryInfo';
import { usePageTitle } from '../utils/usePageTitle';

export const ManufacturingPage: React.FC = () => {
  usePageTitle(
    'Manufacturing Infrastructure & Quality Control',
    'Explore our dress manufacturing standards: AQL 2.5 quality control, 4-point fabric inspection, digitized CAD pattern grading, and needle detector screening.'
  );

  const qcStages = [
    {
      stage: '01',
      title: 'Raw Material & Fabric Inspection',
      system: 'ASTM D5430 4-Point System',
      description: '100% of bulk fabric rolls are inspected upon delivery from certified mills. We assess defect point counts per 100 square yards, color shading across roll sides, and verify roll-to-roll consistency under standard D65 lightbox conditions.',
      tests: ['Shrinkage testing (AATCC 135)', 'Color fastness to washing (ISO 105-C06)', 'Seam slippage resistance (ASTM D434)'],
    },
    {
      stage: '02',
      title: 'Precision CAD Pattern & Automated Cutting',
      system: 'Lectra / Gerber CAD Grading',
      description: 'Pattern drafting is digitized to control measurement tolerances within +/- 0.5 cm. Automated fabric spreading tables and vacuum cutting ensure strict grain-line alignment, critical for bias cuts and tiered silhouettes.',
      tests: ['True grain alignment verification', 'Marker efficiency optimization', 'Layer ply tension relaxation prior to cut'],
    },
    {
      stage: '03',
      title: 'Inline Sewing & Assembly Surveillance',
      system: 'Statistical Inline QC Checkpoints',
      description: 'QC inspectors patrol each of the 4 sewing lines every 60 minutes. Every workstation is audited for stitch per inch (SPI 12–14), tension balance, seam puckering, reinforced backtacking, and symmetrical darts.',
      tests: ['Critical seam pull strength testing', 'Zipper run smoothness & top hook security', 'Lining drape & non-peeking verification'],
    },
    {
      stage: '04',
      title: 'Final AQL 2.5 Audit & Metal Detection',
      system: 'ISO 2859-1 Level II Sampling',
      description: 'Prior to carton loading, independent quality auditors draw random samples based on AQL 2.5 Major / 4.0 Minor parameters. 100% of finished garments pass through dual-head conveyor needle detectors (detecting ferrous particles down to 1.0mm).',
      tests: ['100% Conveyor needle detector screening', 'Carton drop test & moisture meter verification', 'Full photographic inspection report for client sign-off'],
    },
  ];

  const machineryStats = [
    { title: 'Juki & Brother High-Speed Lockstitch', count: '180 Units', purpose: 'Standard seam joinery with clean reverse backtacking' },
    { title: 'Pegasus 5-Thread Safety Overlock', count: '65 Units', purpose: 'Edge overcasting and secure structural seam assembly' },
    { title: 'Automated CAD Cutting & Spreading', count: '2 Complete Lines', purpose: 'High precision multi-ply cut accuracy' },
    { title: 'Hashima Conveyor Needle Detectors', count: '2 Testing Stations', purpose: '1.0mm ferrous particle foreign object detection' },
    { title: 'Steam Vacuum Ironing Tables', count: '24 Stations', purpose: 'Final dimensional pressing without surface glaze' },
    { title: 'Multi-Head Schiffli Embroidery', count: '3 Units (12-head)', purpose: 'Custom eyelet and floral placement embroidery' },
  ];

  return (
    <div className="bg-[#FAF8F5] min-h-screen pb-20">
      {/* Top Header Banner */}
      <div className="bg-white border-b border-[#E5E1DA] py-8">
        <div className="container-b2b text-left">
          <Breadcrumbs items={[{ label: 'Manufacturing & Quality' }]} />
          
          <div className="mt-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Production Systems
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1F1F1F] mt-1">
              Manufacturing &amp; Quality Control
            </h1>
            <p className="text-sm sm:text-base text-[#6B6B6B] mt-2 max-w-3xl leading-relaxed">
              Our export production methodology combines computerized pre-production workflows with uncompromising AQL 2.5 multi-stage quality inspections.
            </p>
          </div>
        </div>
      </div>

      <div className="container-b2b mt-10 space-y-12 text-left">
        {/* Section 1: 4-Stage QC Protocol */}
        <section className="bg-white border border-[#E5E1DA] p-6 sm:p-10 rounded-[3px]">
          <div className="mb-8 border-b border-[#E5E1DA] pb-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Standard Protocol
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1F1F] mt-1">
              4-Stage Quality Assurance Workflow
            </h2>
            <p className="text-sm text-[#6B6B6B] mt-1 max-w-2xl">
              Zero tolerance for construction defects. Each garment is monitored from raw greige fabric through sealed export carton.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {qcStages.map((qc) => (
              <div
                key={qc.stage}
                className="bg-[#FAF8F5] border border-[#E5E1DA] p-6 rounded-[2px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <span className="font-serif text-3xl font-bold text-[#7A2E3A]">
                      Stage {qc.stage}
                    </span>
                    <span className="font-mono text-[11px] bg-white border border-[#E5E1DA] px-2 py-0.5 text-[#1F1F1F] rounded-[2px]">
                      {qc.system}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#1F1F1F] mb-2">
                    {qc.title}
                  </h3>

                  <p className="text-xs text-[#6B6B6B] leading-relaxed mb-4">
                    {qc.description}
                  </p>
                </div>

                <div className="border-t border-[#E5E1DA] pt-3">
                  <span className="text-[11px] font-semibold text-[#1F1F1F] block mb-1">
                    Key Laboratory Verification:
                  </span>
                  <ul className="text-xs text-[#6B6B6B] space-y-1">
                    {qc.tests.map((t, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="text-[#7A2E3A] font-bold">&bull;</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Machine Fleet & Floor Capacity */}
        <section className="bg-white border border-[#E5E1DA] p-6 sm:p-10 rounded-[3px]">
          <div className="mb-8 border-b border-[#E5E1DA] pb-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#7A2E3A]">
              Infrastructure
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F1F1F] mt-1">
              Factory Machinery &amp; Technical Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {machineryStats.map((m, idx) => (
              <div key={idx} className="border border-[#E5E1DA] p-5 rounded-[2px] bg-[#FAF8F5]">
                <div className="flex flex-wrap justify-between items-baseline gap-2 mb-2">
                  <h3 className="text-sm font-semibold text-[#1F1F1F]">
                    {m.title}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#7A2E3A]">
                    {m.count}
                  </span>
                </div>
                <p className="text-xs text-[#6B6B6B]">
                  {m.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Third Party Audits & Social Compliance */}
        <section className="bg-white border border-[#E5E1DA] p-6 sm:p-8 rounded-[3px]">
          <h3 className="font-serif text-2xl font-bold text-[#1F1F1F] mb-3">
            Third-Party Inspection Support (SGS, Intertek, Bureau Veritas)
          </h3>
          <p className="text-sm text-[#6B6B6B] leading-relaxed mb-6 max-w-3xl">
            We provide full logistics cooperation and dedicated testing rooms for third-party inspection agencies appointed by international buyers. Pre-shipment inspection (PSI) certificates are provided prior to commercial bill of lading release.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((c, i) => (
              <div key={i} className="border border-[#E5E1DA] p-4 bg-[#FAF8F5] rounded-[2px]">
                <span className="font-mono text-xs font-bold text-[#7A2E3A] block">{c.code}</span>
                <span className="text-xs font-semibold text-[#1F1F1F] block mt-1">{c.title}</span>
                <p className="text-[11px] text-[#6B6B6B] mt-1">{c.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#FAF8F5] border border-[#E5E1DA] p-5 sm:p-8 rounded-[3px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#1F1F1F]">
              Require a Factory Audit or Sample Fabric Swatch Book?
            </h3>
            <p className="text-xs text-[#6B6B6B] mt-1">
              Our export management team coordinates physical swatch couriers and video factory walkthroughs.
            </p>
          </div>
          <Link
            to="/contact"
            className="bg-[#7A2E3A] hover:bg-[#63242E] text-white text-sm font-medium px-6 py-3 rounded-[2px] transition-colors shrink-0"
          >
            Request Factory Audit Pack
          </Link>
        </section>
      </div>
    </div>
  );
};

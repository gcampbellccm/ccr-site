import React from 'react';
import { motion } from 'motion/react';
import { Section, Button } from './UI';
import { 
  Building2, 
  Users, 
  Microscope, 
  ShieldCheck, 
  Thermometer, 
  Database, 
  Printer, 
  Download, 
  MapPin, 
  Monitor, 
  Server,
  Zap,
  Activity
} from 'lucide-react';

export const SiteProfile: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <Section>
        <div className="max-w-5xl mx-auto">
          {/* Header Controls */}
          <div className="flex justify-between items-center mb-8 no-print">
            <h1 className="text-2xl font-bold text-brand-text">Site Capabilities Statement</h1>
            <div className="flex gap-4">
              <Button variant="outline" size="sm" onClick={handlePrint} className="flex items-center gap-2">
                <Printer size={16} /> Print/Save as PDF
              </Button>
            </div>
          </div>

          {/* Profile Paper */}
          <div className="bg-white shadow-2xl rounded-[2rem] border border-gray-100 overflow-hidden print:shadow-none print:border-none print:rounded-none">
            {/* Letterhead Header */}
            <div className="bg-brand-text text-white p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <div className="text-brand-primary text-xs font-black uppercase tracking-[3px] mb-2">Facility Profile</div>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Campbell Clinical Research</h2>
                <div className="flex items-center gap-2 text-gray-400 mt-2 text-sm">
                  <MapPin size={14} className="text-brand-secondary" />
                  Williamson Health Hospital, 6th Fl | 4323 Carothers Pkwy, Franklin, TN
                </div>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl border border-white/10 backdrop-blur-sm">
                <div className="text-right">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary mb-1">Status</div>
                  <div className="text-sm font-bold">Active | Recruiting</div>
                </div>
              </div>
            </div>

            <div className="p-12 space-y-12">
              {/* Executive Summary */}
              <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                  <h3 className="text-lg font-black uppercase tracking-widest text-brand-primary mb-4 flex items-center gap-2">
                    <Building2 size={20} /> Facility Overview
                  </h3>
                  <p className="text-brand-muted leading-relaxed mb-6">
                    A premier 4,000 sq. ft. neurology-focused research center located directly within Williamson Health Hospital. Our facility is engineered for high-volume Phase II-V industry-sponsored clinical trials, combining hospital-integrated safety with private-site operational speed.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-brand-bg p-4 rounded-xl border border-brand-border">
                      <div className="text-2xl font-black text-brand-text">9</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Dedicated Exam Rooms</div>
                    </div>
                    <div className="bg-brand-bg p-4 rounded-xl border border-brand-border">
                      <div className="text-2xl font-black text-brand-text">4,000</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Square Footage</div>
                    </div>
                  </div>
                </div>
                <div className="bg-brand-text text-white p-8 rounded-3xl">
                  <h4 className="font-bold mb-4 text-brand-secondary">Key Metrics</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="text-2xl font-black italic">95%</div>
                      <div className="text-[10px] uppercase font-bold text-gray-400">Enrollment Goal Avg</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black italic">92%</div>
                      <div className="text-[10px] uppercase font-bold text-gray-400">Patient Retention</div>
                    </div>
                    <div>
                      <div className="text-2xl font-black italic">&lt; 48h</div>
                      <div className="text-[10px] uppercase font-bold text-gray-400">Data Entry Latency</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personnel */}
              <div>
                <h3 className="text-lg font-black uppercase tracking-widest text-brand-primary mb-6 flex items-center gap-2">
                  <Users size={20} /> Research Personnel
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl border border-brand-border hover:bg-gray-50 transition-colors">
                    <div className="font-black text-brand-text mb-1">Gretchen Campbell, MD</div>
                    <div className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-3">Principal Investigator</div>
                    <p className="text-xs text-brand-muted leading-relaxed">Board-Certified Neurologist. Former Vanderbilt Associate Professor. Over 20 years of neurology leadership and PI experience across 50+ global trials.</p>
                  </div>
                  <div className="p-6 rounded-2xl border border-brand-border hover:bg-gray-50 transition-colors">
                    <div className="font-black text-brand-text mb-1">Heather Horton, MD, MBA</div>
                    <div className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-3">Sub-Investigator</div>
                    <p className="text-xs text-brand-muted leading-relaxed">Board-Certified Neurologist & ABPN Diplomate. Physician Executive MBA. Expert in Botox for Migraine, EEG/EMG, and Movement Disorder protocols.</p>
                  </div>
                  <div className="p-6 rounded-2xl border border-brand-border hover:bg-gray-50 transition-colors text-brand-text">
                    <div className="font-black mb-1">Sydney Dawes, B.Sc.</div>
                    <div className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-3">Lead Clinical Research Coordinator</div>
                    <p className="text-xs text-brand-muted leading-relaxed">GCP/IATA certified. Certified rater (C-SSRS, CDR) with mastery in Medidata, Veeva, IQVIA, Zelta, and Signant Health eCOA/IRT platforms.</p>
                  </div>
                  <div className="p-6 rounded-2xl border border-brand-border hover:bg-gray-50 transition-colors text-brand-text">
                    <div className="font-black mb-1">Kemberlyne Cordero, BSN, RN</div>
                    <div className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-3">Research Infusion Nurse</div>
                    <p className="text-xs text-brand-muted leading-relaxed">Specialist in IV dispensing of IP and infusion therapy. Former VUMC Medical ICU RN. Bilingual (Spanish) with deep experience in Phase II-V neurology protocols.</p>
                  </div>
                </div>
              </div>

              {/* Therapeutic Areas & Disease States Studied */}
              <div>
                <h3 className="text-lg font-black uppercase tracking-widest text-brand-primary mb-6 flex items-center gap-2">
                  <Activity size={20} /> Therapeutic Areas & Disease States Studied
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-brand-bg border border-brand-border">
                    <div className="flex items-center gap-2 text-brand-primary font-black text-sm mb-2">
                      <Activity size={16} /> Multiple Sclerosis (MS)
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      Specialized rapid-infusion suite, IV disease-modifying therapies (anti-CD20 targeted antibodies like Briumvi), EDSS-certified evaluators, and longitudinal patient tracking for Relapsing MS (RMS).
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-brand-bg border border-brand-border">
                    <div className="flex items-center gap-2 text-brand-primary font-black text-sm mb-2">
                      <Zap size={16} /> Migraine & Headache
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      Phase II-IV acute & prevention trials, prodrome intervention protocols (CGRP antagonists), novel oral preventatives (MRGPRX2), and botulinum toxin administration.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-brand-bg border border-brand-border">
                    <div className="flex items-center gap-2 text-brand-primary font-black text-sm mb-2">
                      <Microscope size={16} /> Alzheimer’s & Memory
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      National registries (ALZ-NET), Mild Cognitive Impairment (MCI) and early Alzheimer’s trials, biomarker diagnostics, and certified cognitive raters (CDR, ADAS-Cog).
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-brand-bg border border-brand-border">
                    <div className="flex items-center gap-2 text-brand-primary font-black text-sm mb-2">
                      <Users size={16} /> Movement Disorders
                    </div>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      Parkinson’s Disease motor fluctuations, tremor, continuous infusion therapies, and certified MDS-UPDRS scoring capabilities.
                    </p>
                  </div>
                </div>
              </div>

              {/* Infrastructure & Equipment */}
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-lg font-black uppercase tracking-widest text-brand-primary mb-6 flex items-center gap-2">
                    <Microscope size={20} /> Specialized Equipment
                  </h3>
                  <ul className="space-y-3">
                    {[
                      { icon: <Thermometer size={14}/>, label: 'Standardized IP Storage', val: 'Accucold Refrig / CRT' },
                      { icon: <Building2 size={14}/>, label: 'Research Infusion Suite', val: 'Dedicated Area w/ RN Oversight' },
                      { icon: <ShieldCheck size={14}/>, label: '24/7 Digital Monitoring', val: 'Elitech GSP-6 & T&D TR75A' },
                      { icon: <ShieldCheck size={14}/>, label: 'Ultra Low Temp Freezers', val: 'Two (2) Scientific K205ULT' },
                      { icon: <ShieldCheck size={14}/>, label: 'Medical Freezer', val: 'Accucold VT65MV (-20°C)' },
                      { icon: <Database size={14}/>, label: 'Centrifuges', val: 'Eppendorf 5702R & Zip IQ' },
                      { icon: <Zap size={14}/>, label: 'Infusion Pumps', val: 'Vista Basic 637/202 Units' },
                      { icon: <Monitor size={14}/>, label: 'Diagnostics', val: 'Eli 150c EKG, Detecto 339 Scale' },
                      { icon: <Building2 size={14}/>, label: 'Lab Services', val: 'On-Site Phlebotomy & PK Processing' },
                    ].map((item, i) => (
                      <li key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 font-medium">
                        <div className="flex items-center gap-3 text-brand-text text-sm">
                          {item.icon}
                          {item.label}
                        </div>
                        <span className="text-xs font-bold text-brand-muted">{item.val}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase tracking-widest text-brand-primary mb-6 flex items-center gap-2">
                    <Server size={20} /> Integrated Systems
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'eClinicalWorks', type: 'EHR/EMR' },
                      { name: 'Medidata Rave', type: 'EDC System' },
                      { name: 'Veeva Systems', type: 'eTMF / Quality' },
                      { name: 'Asana Premium', type: 'Project Management' },
                      { name: 'Advarra / WCG', type: 'Central IRB Access' },
                      { name: 'High-Speed Internet', type: 'Network Infrastructure' },
                    ].map((item, i) => (
                      <div key={i} className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <div className="text-sm font-bold text-brand-text">{item.name}</div>
                        <div className="text-[9px] font-black uppercase tracking-widest text-brand-muted">{item.type}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Site Differentiators */}
              <div className="pt-12 border-t border-gray-100 grid md:grid-cols-3 gap-12">
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-brand-text mb-4 underline decoration-brand-secondary decoration-2 underline-offset-4">Monitoring Facilities</h4>
                  <p className="text-[11px] text-brand-muted leading-relaxed">
                    Dedicated workspace for CRAs and Monitors. High-speed guest Wi-Fi, secure printing, and private area for EHR review. Ample space for multi-day monitoring visits.
                  </p>
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-brand-text mb-4 underline decoration-brand-secondary decoration-2 underline-offset-4">Cognitive Testing</h4>
                  <p className="text-[11px] text-brand-muted leading-relaxed">
                    Acoustically isolated, distraction-free rooms optimized for sensitive cognitive batteries (MoCA, MMSE, ADAS-Cog, CDR-SB). Certified raters on staff.
                  </p>
                </div>
                <div>
                  <h4 className="font-black text-sm uppercase tracking-widest text-brand-text mb-4 underline decoration-brand-secondary decoration-2 underline-offset-4">Patient Safety</h4>
                  <p className="text-[11px] text-brand-muted leading-relaxed">
                    Located within Williamson Health Hospital. Direct access to a full-service emergency department and crash carts, providing an unparalleled safety net for Phase II neurology protocols.
                  </p>
                </div>
              </div>

              {/* Contact for Feasibility */}
              <div className="mt-12 p-8 bg-brand-bg rounded-3xl border border-brand-primary/20 text-center no-print">
                <h4 className="font-extrabold text-brand-text mb-2">Ready to initiate feasibility?</h4>
                <p className="text-sm text-brand-muted mb-6">Contact our business development team to request a site visit or p-SSV.</p>
                <div className="text-sm font-bold text-brand-primary">info@campbellresearch.com | (615) 555-0123</div>
              </div>
            </div>

            {/* Footer Tag */}
            <div className="bg-gray-50 p-6 border-t border-gray-100 text-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[4px]">Verified Site Profile | {new Date().getFullYear()}</p>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

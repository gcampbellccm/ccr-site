import React from 'react';
import { motion } from 'motion/react';
import { Section, Button } from './UI';
import { Microscope, Users, Zap, ShieldCheck, BarChart3, Clock, CheckCircle2, FileText, Building2, Thermometer, Database, Award, Download } from 'lucide-react';

interface ForSponsorsProps {
  onPageChange: (page: string) => void;
}

export const ForSponsors: React.FC<ForSponsorsProps> = ({ onPageChange }) => {
  return (
    <div className="pt-20">
      {/* Hero - High Impact Sponsor Landing */}
      <section className="bg-brand-bg py-16 md:py-24 px-4 sm:px-6 border-b border-brand-border">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-widest mb-8">
              Premier Site Partnership
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.1] tracking-tight text-brand-text">
              High-Quality Data. <br /><span className="text-brand-primary">Reliable Site Execution.</span>
            </h1>
            <p className="text-xl text-brand-muted leading-relaxed mb-12 max-w-3xl mx-auto">
              Campbell Clinical Research (CCR) delivers expert neurology leadership and professional site management for industry-sponsored clinical trials. Partner with a site that consistently meets enrollment goals and exceeds data quality standards.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="primary" size="lg" onClick={() => onPageChange('contact')}>
                Request Site Feasibility
              </Button>
              <Button variant="secondary" size="lg" className="flex items-center gap-2" onClick={() => onPageChange('site-profile')}>
                <Download size={18} /> View Site Profile
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TMO Partnership Highlight - Force Multiplier */}
      <Section className="bg-brand-bg border-b border-brand-border py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-primary border border-brand-border">
              <Award size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-brand-text">Strategic TMO Partnership</h3>
              <p className="text-brand-muted text-sm">Partnered with <strong>KI Health Partners</strong> for enhanced operational oversight and study management.</p>
            </div>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <div className="text-2xl font-black text-brand-primary">2-3 Wks</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Avg. Startup</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-black text-brand-primary">95%+</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Enrollment Rate</div>
            </div>
          </div>
        </div>
      </Section>

      {/* Performance Metrics Dashboard */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Proven Site Performance</h2>
          <p className="text-brand-muted">Our metrics reflect a commitment to operational excellence and protocol adherence.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Recruitment to Goal', val: '95%+', desc: 'Consistent achievement of enrollment targets across complex neurology protocols.' },
            { label: 'Data Entry Latency', val: '< 48h', desc: 'Rapid EDC completion to support real-time data monitoring and cleaning.' },
            { label: 'Patient Retention', val: '92%', desc: 'High longitudinal compliance through dedicated patient engagement strategies.' },
            { label: 'Regulatory Turnaround', val: '14 Days', desc: 'Accelerated document processing and contract execution workflows.' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm hover:shadow-md transition-all">
              <div className="text-4xl font-black text-brand-primary mb-4">{stat.val}</div>
              <h4 className="font-bold text-brand-text mb-2">{stat.label}</h4>
              <p className="text-xs text-brand-muted leading-relaxed">{stat.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Site Capabilities Section */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Premier Site Capabilities</h2>
          <p className="text-brand-muted">Campbell Clinical Research is structured to exceed the rigorous selection criteria of global Sponsors and CROs through operational excellence and clinical depth.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { 
              title: 'Proven Clinical Experience', 
              desc: 'Over 15 years of Phase II-V experience across major neurology indications with a track record of high-quality data and protocol adherence.',
              icon: <Award className="text-brand-primary" />
            },
            { 
              title: 'Advanced Site Facilities', 
              desc: 'Optimized facility with locked IP storage, medical-grade refrigeration, and dedicated exam rooms for specialized neurological testing.',
              icon: <Building2 className="text-brand-primary" />
            },
            { 
              title: 'Robust Patient Population', 
              desc: 'Access to an extensive internal patient database and a strong local physician referral network to ensure rapid recruitment.',
              icon: <Users className="text-brand-primary" />
            },
            { 
              title: 'Specialized Assessments', 
              desc: 'Certified raters proficient in study-specific assessments including EDSS, MDS-UPDRS, and complex cognitive batteries.',
              icon: <Microscope className="text-brand-primary" />
            },
            { 
              title: 'Competing Trial Management', 
              desc: 'Proactive management of protocol exclusivity and enrollment priority to ensure your study meets its recruitment milestones.',
              icon: <BarChart3 className="text-brand-primary" />
            },
            { 
              title: 'Resource Adequacy', 
              desc: 'Full-time dedicated research staff and a strategic TMO partnership to provide scalable resources for any study size.',
              icon: <Zap className="text-brand-primary" />
            }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-brand-bg border border-brand-border flex flex-col items-start">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h3 className="font-bold mb-3">{item.title}</h3>
              <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* PI Excellence Section */}
      <Section className="bg-white text-brand-text overflow-hidden relative border-y border-brand-border">
        <div className="absolute top-0 left-0 w-1/3 h-full bg-brand-primary/5 skew-x-12 -translate-x-1/2" />
        <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8">Expert PI Oversight</h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-8">
              Dr. Gretchen Campbell provides hands-on clinical leadership for every trial. Her extensive background as a Vanderbilt Associate Professor and Board-Certified Neurologist ensures the highest level of clinical depth for rater-based assessments.
            </p>
            <div className="space-y-4 mb-10">
              {[
                'Active, hands-on oversight of all study activities',
                'Expertise in EDSS, MDS-UPDRS, and cognitive scales',
                'Experienced PI for AbbVie, Novartis, Sanofi, and more',
                'Board-Certified Neurologist with 20+ years experience'
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-primary" size={20} />
                  <span className="font-bold text-sm text-brand-text">{text}</span>
                </div>
              ))}
            </div>
            <Button variant="primary" onClick={() => onPageChange('about')}>View PI Profile</Button>
          </div>
          <div className="relative">
             <div className="aspect-square rounded-3xl overflow-hidden border-8 border-brand-bg shadow-2xl">
               <img src="https://pics.ccrsite.com/GC%20AI%20white%20coat.png" alt="Dr. Gretchen Campbell" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
             </div>
             <div className="absolute -bottom-6 -right-6 bg-brand-primary p-8 rounded-2xl shadow-xl max-w-[240px] text-white">
               <div className="text-3xl font-black mb-1">20+</div>
               <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Years of Clinical Research Expertise</div>
             </div>
          </div>
        </div>
      </Section>

      {/* Facility Visual Section */}
      <Section className="bg-brand-text text-white overflow-hidden relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white/5 shadow-2xl">
              <img 
                src="https://pics.ccrsite.com/WMC%20pic.png" 
                alt="Williamson Medical Center - CCR Facility Location" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="flex items-center gap-3">
                  <Building2 className="text-brand-secondary" />
                  <span className="text-sm font-bold uppercase tracking-widest text-white/90">Williamson Health Campus | CCR 6th Floor</span>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/20 text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
              Strategic Site Advantage
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8">Hospital-Integrated <br /><span className="text-brand-secondary">Safety & Access</span></h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              CCR is uniquely positioned within **Williamson Health Hospital** (Williamson Medical Center). This institutional integration provides sponsors with an unparalleled safety net for Phase II-V protocols.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Immediate ED Access', desc: 'Direct on-campus access to full-service emergency department and crash carts.' },
                { title: 'Clinical Synergy', desc: 'Seamless integration with hospital diagnostic services and specialist networks.' },
                { title: 'Patient Credibility', desc: 'A familiar, trusted medical destination for trial participants in the Southeast.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <CheckCircle2 size={18} className="text-brand-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Infrastructure & Equipment Grid */}
      <Section>
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Robust Site Infrastructure</h2>
            <p className="text-brand-muted">Our facility is fully equipped and resource-optimized for Phase II-V neurology protocols, ensuring we meet all study-specific technical requirements.</p>
          </div>
          <Button variant="outline" onClick={() => onPageChange('contact')}>Schedule Site Visit</Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Precision IP Storage', desc: 'Secure CRT (Controlled Room Temp), Refrigerated, -20°C, and dual -80°C ultra-low temp storage with 24/7 digital monitoring.', icon: <Thermometer /> },
            { title: 'Advanced Lab & PK', desc: 'Expert PK sample processing and outbound shipping. Equipped with both ambient and refrigerated centrifuges.', icon: <Database /> },
            { title: 'Infusion & Diagnostics', desc: 'Dedicated infusion suite with on-site pumps, our own EKG/ECG equipment, and medical-grade standardized scales.', icon: <Building2 /> },
            { title: 'GCP/ICH Compliance', desc: '100% staff certification in GCP and IATA. Robust, audited SOPs governing all site resources.', icon: <ShieldCheck /> },
            { title: 'Monitor Workspace', desc: 'Dedicated, secure workspace for CRA monitoring visits with high-speed internet and EMR access.', icon: <Users /> },
            { title: 'Resource Scalability', desc: 'Strategic TMO partnership providing additional regulatory and operational support for rapid study scaling.', icon: <Clock /> },
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-brand-bg border border-brand-border group hover:border-brand-primary transition-all">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-primary mb-6 group-hover:bg-brand-primary group-hover:text-white transition-all">
                {item.icon}
              </div>
              <h3 className="font-bold mb-3">{item.title}</h3>
              <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Quality & Data Integrity */}
      <Section className="bg-brand-bg text-brand-text border-y border-brand-border">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8 text-brand-text">Commitment to <br />Data Integrity</h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-10">
              We understand that the value of a clinical trial lies in the quality of its data. CCR adheres to strict ALCOA-C standards to ensure every data point is attributable, legible, contemporaneous, original, accurate, and complete.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-bold text-sm">SOP-Driven Workflows</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <BarChart3 size={20} />
                </div>
                <span className="font-bold text-sm">Internal QA Audits</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <FileText size={20} />
                </div>
                <span className="font-bold text-sm">ALCOA-C Adherence</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Zap size={20} />
                </div>
                <span className="font-bold text-sm">Rapid EDC Entry</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-10 rounded-3xl border border-brand-border shadow-sm">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-brand-text">
              <Microscope className="text-brand-primary" />
              Therapeutic Specialization
            </h3>
            <div className="space-y-4">
              {[
                { area: 'Multiple Sclerosis (RMS)', trials: 'Phase II-IV Infusions & DMTs' },
                { area: 'Chronic & Episodic Migraine', trials: 'Phase II-IV Prevention & Acute' },
                { area: 'Alzheimer’s Disease & MCI', trials: 'MCI & Early AD Registry/Therapeutics' },
                { area: 'Neuromuscular & Movement Disorders', trials: 'Parkinson\'s & Essential Tremor' },
                { area: 'Parkinson’s Disease', trials: 'Motor Fluctuations & Infusion Protocols' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-brand-bg border border-brand-border">
                  <span className="font-bold text-sm text-brand-text">{item.area}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">{item.trials}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-brand-border">
              <Button variant="primary" className="w-full" onClick={() => onPageChange('studies')}>View Completed Trials</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 text-brand-text">Partner with a Proven <br />Neurology Site</h2>
          <p className="text-brand-muted mb-10 text-lg leading-relaxed">
            Discuss your upcoming protocol with our leadership team and discover why CCR is the preferred choice for neurology research in the Southeast.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Button size="lg" onClick={() => onPageChange('contact')}>Contact Business Development</Button>
            <Button variant="outline" size="lg" onClick={() => onPageChange('contact')}>Request Site Feasibility</Button>
          </div>
        </div>
      </Section>
    </div>
  );
};

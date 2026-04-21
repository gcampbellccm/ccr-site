import React from 'react';
import { Section, Button } from './UI';
import { ArrowLeft, CheckCircle2, AlertCircle, Info, Calendar, Building2, Tag } from 'lucide-react';
import { Study } from '../types';

interface StudyDetailsProps {
  study: Study;
  onBack: () => void;
  onCheckEligibility: () => void;
}

export const StudyDetails: React.FC<StudyDetailsProps> = ({ study, onBack, onCheckEligibility }) => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-brand-bg py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-brand-muted hover:text-brand-primary transition-colors mb-8 font-bold text-sm"
          >
            <ArrowLeft size={16} /> Back to All Studies
          </button>
          
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
              study.status === 'Enrolling' ? 'bg-green-100 text-green-700' : 
              study.status === 'Upcoming' ? 'bg-amber-100 text-amber-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {study.status}
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest">
              {study.phase}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-brand-text mb-6 leading-tight">
            {study.name}
          </h1>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 py-8 border-y border-brand-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center shrink-0">
                <Tag className="text-brand-primary" size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted font-bold">Therapeutic Area</p>
                <p className="text-sm font-bold">{study.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center shrink-0">
                <Building2 className="text-brand-primary" size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted font-bold">Sponsor</p>
                <p className="text-sm font-bold">{study.sponsor || 'Clinical Research Partner'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-brand-border flex items-center justify-center shrink-0">
                <Info className="text-brand-primary" size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-brand-muted font-bold">Trial ID</p>
                <p className="text-sm font-bold">{study.trialId || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-12">
              <div>
                <h2 className="text-2xl font-extrabold mb-6">Study Overview</h2>
                <p className="text-brand-muted leading-relaxed mb-6 italic">
                  {study.desc}
                </p>
                <p className="text-brand-muted leading-relaxed">
                  {study.fullDetails || "This clinical research study is being conducted to evaluate the safety and effectiveness of an investigational treatment. Participation in clinical trials is vital for the advancement of medical science and the development of new therapeutic options for patients."}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold mb-6">Eligibility Criteria</h2>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100">
                    <h3 className="flex items-center gap-2 text-green-800 font-bold mb-4 text-sm">
                      <CheckCircle2 size={18} /> Inclusion Criteria
                    </h3>
                    <ul className="space-y-3">
                      {(study.eligibilityCriteria?.inclusion || [
                        'Diagnosis of the condition being studied',
                        'Aged 18 years or older',
                        'Willing and able to provide informed consent'
                      ]).map((item, i) => (
                        <li key={i} className="text-xs text-green-900/70 flex gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-green-400 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-red-50/50 p-6 rounded-2xl border border-red-100">
                    <h3 className="flex items-center gap-2 text-red-800 font-bold mb-4 text-sm">
                      <AlertCircle size={18} /> Exclusion Criteria
                    </h3>
                    <ul className="space-y-3">
                      {(study.eligibilityCriteria?.exclusion || [
                        'Currently participating in another clinical trial',
                        'Pregnant or breastfeeding',
                        'Known allergy to the study medication'
                      ]).map((item, i) => (
                        <li key={i} className="text-xs text-red-900/70 flex gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-red-400 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm sticky top-32">
                <h3 className="text-lg font-bold mb-6">Interested in this study?</h3>
                <p className="text-sm text-brand-muted mb-8 leading-relaxed">
                  See if you might qualify for this trial by completing our quick eligibility screening.
                </p>
                <div className="space-y-4">
                  <Button className="w-full" onClick={onCheckEligibility}>
                    Check Eligibility
                  </Button>
                  <Button variant="outline" className="w-full">
                    Contact Study Team
                  </Button>
                </div>
                
                <div className="mt-8 pt-8 border-t border-brand-border">
                  <div className="flex items-center gap-3 text-brand-muted">
                    <Calendar size={18} />
                    <span className="text-xs font-bold">Estimated Duration: 6-12 Months</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

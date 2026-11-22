import React, { useState } from 'react';
import { Section, Button } from './UI';
import { 
  ArrowLeft, CheckCircle2, AlertCircle, Info, Calendar, Building2, Tag, 
  HeartHandshake, Sparkles, BookOpen, Clock, HelpCircle, ShieldCheck, ShieldAlert, UserCheck, FileText
} from 'lucide-react';
import { Study } from '../types';

interface StudyDetailsProps {
  study: Study;
  onBack: () => void;
  onCheckEligibility: () => void;
}

export const StudyDetails: React.FC<StudyDetailsProps> = ({ study, onBack, onCheckEligibility }) => {
  // If the study has a plain language guide, default to the patient-friendly view
  const [activeView, setActiveView] = useState<'plain' | 'scientific'>('plain');

  const guide = study.plainLanguageGuide;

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
              study.status === 'Enrolling' ? 'bg-green-100 text-green-700 font-extrabold ring-1 ring-green-600/20' : 
              study.status === 'Upcoming' ? 'bg-amber-100 text-amber-700' :
              'bg-blue-100 text-blue-700'
            }`}>
              {study.status === 'Enrolling' ? '● Actively Enrolling' : study.status}
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest">
              {study.phase}
            </span>
            {guide && (
              <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <BookOpen size={12} className="text-teal-600" /> Participant Guide Available
              </span>
            )}
            {study.medicationNotice && (
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 border border-amber-300">
                <ShieldCheck size={12} className="text-amber-700" /> Commercial Therapy • Routine Prior Auth
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-brand-text mb-6 leading-tight">
            {study.name}
          </h1>

          {study.title && (
            <div className="mb-8 p-5 rounded-2xl bg-white border border-brand-primary/20 shadow-sm">
              <span className="block text-[10px] font-extrabold uppercase tracking-widest text-brand-primary mb-1.5">
                Official Protocol Title
              </span>
              <p className="text-sm font-semibold text-brand-text leading-relaxed tracking-wide">
                {study.title}
              </p>
            </div>
          )}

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

          {study.medicationNotice && (
            <div className="mt-6 p-5 rounded-2xl bg-amber-50 border border-amber-200/90 shadow-sm flex items-start gap-3.5">
              <ShieldAlert className="text-amber-700 shrink-0 mt-0.5" size={22} />
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 block mb-1">
                  Medication Coverage & Prior Authorization Notice
                </span>
                <p className="text-sm font-medium text-amber-950/90 leading-relaxed">
                  {study.medicationNotice}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Content */}
      <Section>
        <div className="max-w-4xl mx-auto">
          {/* Mode Switcher if guide is available */}
          {guide && (
            <div className="mb-10 bg-gray-100 p-1.5 rounded-2xl flex flex-col sm:flex-row gap-2 border border-gray-200">
              <button
                onClick={() => setActiveView('plain')}
                className={`flex-1 py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  activeView === 'plain'
                    ? 'bg-white text-brand-primary shadow-sm ring-1 ring-black/5 font-extrabold'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                <BookOpen size={16} />
                <span>Participant Guide <span className="text-xs opacity-75 font-normal">(In Plain Words)</span></span>
              </button>
              <button
                onClick={() => setActiveView('scientific')}
                className={`flex-1 py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  activeView === 'scientific'
                    ? 'bg-white text-brand-primary shadow-sm ring-1 ring-black/5 font-extrabold'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                <FileText size={16} />
                <span>Clinical & Protocol Overview <span className="text-xs opacity-75 font-normal">(Medical Terms)</span></span>
              </button>
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-12">
              {/* Patient-Friendly Participant Guide */}
              {guide && activeView === 'plain' ? (
                <div className="space-y-8 animate-fadeIn">
                  {/* Banner */}
                  <div className="bg-gradient-to-br from-teal-50 to-blue-50/60 p-6 md:p-8 rounded-3xl border border-teal-100/80 shadow-sm">
                    <div className="flex items-center gap-2.5 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
                      <Sparkles size={16} className="text-teal-600" />
                      <span>{guide.readingLevelBadge || 'Participant & Family Guide • Clear Language Overview'}</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-brand-text mb-3">
                      In Plain Words: What This Study Means for You
                    </h2>
                    <p className="text-sm text-teal-900/80 font-medium leading-relaxed">
                      We wrote this guide specifically for prospective participants and their families in everyday, conversational English without medical confusion.
                    </p>
                    <div className="mt-4 p-4 bg-white/90 rounded-2xl border border-teal-200/50 shadow-sm flex items-start gap-3">
                      <HeartHandshake className="text-teal-600 shrink-0 mt-0.5" size={20} />
                      <div>
                        <span className="text-[11px] font-extrabold text-teal-900 uppercase tracking-wider block mb-0.5">
                          Quick Takeaway
                        </span>
                        <p className="text-sm font-semibold text-brand-text leading-snug">
                          {guide.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 1. What is this study about? */}
                  <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                        <HelpCircle size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-brand-text">1. What is this study about?</h3>
                    </div>
                    <div className="text-sm text-brand-muted leading-relaxed space-y-3 pl-1">
                      {guide.whatIsThisStudy.split('\n\n').map((paragraph, idx) => (
                        <p key={idx} className="leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* 2. Who can join? */}
                  <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center text-green-700">
                        <UserCheck size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-brand-text">2. Who might qualify to take part?</h3>
                    </div>
                    <p className="text-xs text-brand-muted mb-4 pl-1">
                      You may be a good candidate if you meet these general points:
                    </p>
                    <ul className="space-y-3">
                      {guide.whoCanJoin.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-brand-text/90 bg-green-50/40 p-3.5 rounded-xl border border-green-100/60">
                          <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 3. What does taking part look like? */}
                  <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700">
                        <Clock size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-brand-text">3. What does taking part look like?</h3>
                    </div>
                    <p className="text-xs text-brand-muted mb-4 pl-1">
                      Here is what you can expect during the study visits:
                    </p>
                    <div className="space-y-3">
                      {guide.whatToExpect.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-100 text-sm text-brand-text/90">
                          <div className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </div>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4. Costs and medical care */}
                  <div className="bg-emerald-50/60 p-6 md:p-7 rounded-3xl border border-emerald-200/70 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                        <ShieldCheck size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-emerald-950">4. Does it cost anything to take part?</h3>
                    </div>
                    <p className="text-sm text-emerald-950/85 leading-relaxed pl-1">
                      {guide.costsAndCare}
                    </p>
                  </div>
                </div>
              ) : (
                /* Medical / Protocol View */
                <div className="space-y-12">
                  <div>
                    <h2 className="text-2xl font-extrabold mb-6">Clinical Study Overview</h2>
                    <p className="text-brand-muted leading-relaxed mb-6 italic">
                      {study.desc}
                    </p>
                    <p className="text-brand-muted leading-relaxed whitespace-pre-line">
                      {study.fullDetails || "This clinical research study is being conducted to evaluate the safety and effectiveness of an investigational treatment. Participation in clinical trials is vital for the advancement of medical science and the development of new therapeutic options for patients."}
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-extrabold mb-6">Protocol Eligibility Criteria</h2>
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
              )}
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

import React from 'react';
import { Section, Button } from './UI';
import { Microscope, Zap, Users, ChevronRight, Search, CheckCircle2 } from 'lucide-react';
import { studies } from '../data/studies';
import { Study } from '../types';

interface StudiesProps {
  onPageChange: (page: string) => void;
  onViewDetails: (study: Study) => void;
  onCheckEligibility: (study: Study) => void;
}

export const Studies: React.FC<StudiesProps> = ({ onPageChange, onViewDetails, onCheckEligibility }) => {
  const categories = Array.from(new Set(studies.map(s => s.category)));
  
  const getIcon = (category: string) => {
    switch (category) {
      case 'Migraine': return <Microscope className="text-brand-primary" />;
      case 'Alzheimer’s & Memory': return <Users className="text-brand-primary" />;
      case 'Parkinson’s Disease': return <Zap className="text-brand-primary" />;
      default: return <Microscope className="text-brand-primary" />;
    }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-brand-bg py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-brand-text">
            Active & Upcoming <span className="text-brand-primary">Studies</span>
          </h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Explore our current clinical trials and learn how you can participate in advancing neurological medicine.
          </p>
        </div>
      </section>

      {/* Search/Filter Bar Placeholder */}
      <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by condition or keyword..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
          <select className="bg-gray-50 px-6 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 font-bold text-sm">
            <option>All Therapeutic Areas</option>
            {categories.map(cat => <option key={cat}>{cat}</option>)}
          </select>
          <Button>Search Studies</Button>
        </div>
      </div>

      {/* Studies List */}
      <Section>
        <div className="space-y-16">
          {categories.map((cat, i) => (
            <div key={i}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                  {getIcon(cat)}
                </div>
                <h2 className="text-2xl font-extrabold">{cat}</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {studies.filter(s => s.category === cat).map((study, j) => (
                  <div key={j} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        study.status === 'Enrolling' ? 'bg-green-100 text-green-700' : 
                        study.status === 'Upcoming' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {study.status}
                      </div>
                      <div className="text-xs font-bold text-brand-muted">{study.phase}</div>
                    </div>
                    <h3 className="text-xl font-bold mb-4 group-hover:text-brand-primary transition-colors">{study.name}</h3>
                    <p className="text-sm text-brand-muted mb-8 leading-relaxed">
                      {study.desc}
                    </p>
                    <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                      <button 
                        onClick={() => onViewDetails(study)}
                        className="text-brand-primary font-bold text-sm flex items-center gap-2 hover:translate-x-1 transition-transform"
                      >
                        View Study Details <ChevronRight size={16} />
                      </button>
                      <Button variant="outline" size="sm" onClick={() => onCheckEligibility(study)}>
                        Check Eligibility
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Proven Expertise: Completed Research */}
      <Section className="bg-brand-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-xl bg-brand-secondary/20 flex items-center justify-center">
              <CheckCircle2 className="text-brand-text" size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold">Proven Expertise: Completed Research</h2>
              <p className="text-brand-muted">A track record of successful trial execution across key neurological indications.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                area: 'Neuromuscular and Movement Disorders',
                trials: [
                  'Phase III Relapsing MS (Protocol M18-918, AbbVie)',
                  'Phase III Relapsing MS (Protocol M14-397, AbbVie)',
                  'Phase III Relapsing MS (Protocol EFC16034, Sanofi)',
                  'Phase III Advancing MS (Protocol CBAF312AUS02, Novartis)'
                ]
              },
              {
                area: 'Parkinson’s Disease',
                trials: [
                  'Phase III Motor Fluctuations (Protocol M15-736, AbbVie)',
                  'Phase III Psychosis in PD (Protocol ACP-103-063, Acadia)',
                  'Phase II Continuous Infusion (Protocol M20-098, AbbVie)',
                  'Phase II Motor Fluctuations (Protocol ITI-214-202, Intra-Cellular)'
                ]
              },
              {
                area: 'Alzheimer’s & Migraine',
                trials: [
                  'Phase III Alzheimer’s Psychosis (Protocol KAR-031, Karuna)',
                  'Phase II Mild-Moderate AD (Protocol NM101, Biovie)',
                  'Phase III Migraine Prevention (Protocol BHV3500-302, Biohaven)',
                  'Phase II Acute Migraine (Protocol BHV2100-201, Biohaven)'
                ]
              }
            ].map((group, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold mb-6 pb-4 border-b border-gray-50 text-brand-primary">{group.area}</h3>
                <ul className="space-y-4">
                  {group.trials.map((trial, j) => (
                    <li key={j} className="flex items-start gap-3 text-xs text-brand-muted leading-relaxed">
                      <div className="w-1 h-1 rounded-full bg-brand-secondary mt-1.5 shrink-0" />
                      {trial}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Capabilities Callout */}
      <Section className="bg-brand-accent text-white">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-6">Our Research Capabilities</h2>
          <p className="text-white/70 mb-10">
            Beyond our active trials, we offer comprehensive research services for sponsors, including feasibility assessments, site management, and specialized neurological testing.
          </p>
          <Button variant="secondary" onClick={() => onPageChange('sponsors')}>
            View Site Capabilities
          </Button>
        </div>
      </Section>
    </div>
  );
};

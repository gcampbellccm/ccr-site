import React, { useState, useMemo } from 'react';
import { Section, Button } from './UI';
import { Microscope, Zap, Users, ChevronRight, Search, CheckCircle2, Activity, Tag, Sparkles, BookOpen, HeartHandshake, ShieldCheck } from 'lucide-react';
import { studies } from '../data/studies';
import { Study } from '../types';

interface StudiesProps {
  onPageChange: (page: string) => void;
  onViewDetails: (study: Study) => void;
  onCheckEligibility: (study: Study) => void;
}

export const Studies: React.FC<StudiesProps> = ({ onPageChange, onViewDetails, onCheckEligibility }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Enrolling' | 'Upcoming'>('All');

  const priorityOrder = ['Multiple Sclerosis', 'Migraine', 'Alzheimer’s & Memory', 'Parkinson’s Disease'];
  const sortCategories = (cats: string[]) => {
    return [...cats].sort((a, b) => {
      const idxA = priorityOrder.indexOf(a);
      const idxB = priorityOrder.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });
  };

  const categories = useMemo(() => sortCategories(Array.from(new Set(studies.map(s => s.category)))), []);

  const getIcon = (category: string) => {
    switch (category) {
      case 'Migraine': return <Microscope className="text-brand-primary" />;
      case 'Alzheimer’s & Memory': return <Users className="text-brand-primary" />;
      case 'Parkinson’s Disease': return <Zap className="text-brand-primary" />;
      case 'Multiple Sclerosis': return <Activity className="text-brand-primary" />;
      default: return <Microscope className="text-brand-primary" />;
    }
  };

  const filteredStudies = useMemo(() => {
    return studies.filter(s => {
      const matchesSearch = 
        searchTerm.trim() === '' ||
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.title && s.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
        s.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.trialId && s.trialId.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (s.sponsor && s.sponsor.toLowerCase().includes(searchTerm.toLowerCase())) ||
        s.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchTerm, selectedCategory, statusFilter]);

  const displayedCategories = useMemo(() => {
    if (selectedCategory !== 'All') {
      return [selectedCategory].filter(cat => filteredStudies.some(s => s.category === cat));
    }
    return sortCategories(Array.from(new Set(filteredStudies.map(s => s.category))));
  }, [selectedCategory, filteredStudies]);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-brand-bg py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 text-green-800 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} className="text-green-600" /> Currently Enrolling & Active Trials
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-brand-text">
            Clinical <span className="text-brand-primary">Studies & Trials</span>
          </h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Explore our actively enrolling and upcoming clinical research studies in Migraine, Alzheimer’s, Multiple Sclerosis, and Parkinson’s disease.
          </p>
        </div>
      </section>

      {/* Search/Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-stretch md:items-center">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by trial name, drug (e.g. Ubrelvy, Briumvi), protocol ID, or sponsor..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 text-sm"
            />
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-3">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by therapeutic area"
              className="bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 font-bold text-sm text-brand-text flex-1 sm:flex-none"
            >
              <option value="All">All Therapeutic Areas</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              aria-label="Filter by trial status"
              className="bg-gray-50 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/20 font-bold text-sm text-brand-text flex-1 sm:flex-none"
            >
              <option value="All">All Statuses</option>
              <option value="Enrolling">Actively Enrolling</option>
              <option value="Upcoming">Upcoming</option>
            </select>
          </div>
          {(searchTerm || selectedCategory !== 'All' || statusFilter !== 'All') && (
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setStatusFilter('All');
              }}
              className="text-xs font-bold text-brand-primary hover:underline px-2 py-1 whitespace-nowrap self-center"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Studies List */}
      <Section>
        {filteredStudies.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-brand-border p-8">
            <p className="text-lg font-bold text-brand-text mb-2">No studies found matching your criteria</p>
            <p className="text-sm text-brand-muted mb-6">Try clearing your filters or searching for another condition.</p>
            <Button 
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setStatusFilter('All');
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="space-y-16">
            {displayedCategories.map((cat, i) => (
              <div key={i}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                    {getIcon(cat)}
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-brand-text">{cat}</h2>
                    <p className="text-xs text-brand-muted font-medium">
                      {filteredStudies.filter(s => s.category === cat).length} study / trial program{filteredStudies.filter(s => s.category === cat).length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredStudies.filter(s => s.category === cat).map((study, j) => (
                    <div key={j} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all group flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                          <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                            study.status === 'Enrolling' ? 'bg-green-100 text-green-700 font-extrabold ring-1 ring-green-600/20' : 
                            study.status === 'Upcoming' ? 'bg-amber-100 text-amber-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {study.status === 'Enrolling' ? '● Actively Enrolling' : study.status}
                          </div>
                          <div className="text-xs font-bold text-brand-muted bg-gray-50 px-2.5 py-1 rounded-lg">
                            {study.phase}
                          </div>
                        </div>

                        <h3 className="text-xl font-bold mb-3 group-hover:text-brand-primary transition-colors leading-snug">
                          {study.name}
                        </h3>

                        {study.plainLanguageGuide && (
                          <div className="mb-4 bg-teal-50/70 border border-teal-200/60 rounded-2xl p-3.5 shadow-sm">
                            <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-teal-800 uppercase tracking-wider mb-1">
                              <BookOpen size={12} className="text-teal-600" />
                              <span>Participant Summary</span>
                            </div>
                            <p className="text-xs font-medium text-teal-950/85 leading-relaxed line-clamp-2">
                              {study.plainLanguageGuide.summary}
                            </p>
                          </div>
                        )}

                        {study.medicationNotice && (
                          <div className="mb-4 bg-amber-50/80 border border-amber-200/70 rounded-2xl p-3 flex items-start gap-2.5">
                            <ShieldCheck size={16} className="text-amber-700 shrink-0 mt-0.5" />
                            <div className="text-xs">
                              <strong className="text-amber-900 block font-bold text-[11px] uppercase tracking-wider">Commercial Therapy • Routine Prior Auth</strong>
                              <span className="text-amber-950/80 text-[11px] leading-snug">Study medication is not supplied by sponsor; clinic coordinates insurance prior authorization as in standard care.</span>
                            </div>
                          </div>
                        )}

                        {(study.sponsor || study.trialId) && (
                          <div className="flex flex-wrap gap-2 mb-4 text-[11px] font-semibold text-brand-muted">
                            {study.sponsor && (
                              <span className="bg-brand-bg px-2.5 py-1 rounded-md border border-brand-border/60">
                                Sponsor: <strong className="text-brand-text">{study.sponsor}</strong>
                              </span>
                            )}
                            {study.trialId && (
                              <span className="bg-brand-bg px-2.5 py-1 rounded-md border border-brand-border/60">
                                Protocol: <strong className="text-brand-text">{study.trialId}</strong>
                              </span>
                            )}
                          </div>
                        )}

                        {study.title && (
                          <div className="mb-4 bg-brand-primary/5 rounded-xl p-3 border border-brand-primary/15 text-xs">
                            <span className="text-[10px] uppercase tracking-wider font-extrabold text-brand-primary block mb-0.5">
                              Protocol Title
                            </span>
                            <p className="font-semibold text-brand-text/90 line-clamp-2">
                              {study.title}
                            </p>
                          </div>
                        )}

                        <p className="text-sm text-brand-muted mb-8 leading-relaxed">
                          {study.desc}
                        </p>
                      </div>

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
        )}
      </Section>

      {/* Proven Expertise: Completed Research */}
      <Section className="bg-brand-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 rounded-xl bg-brand-secondary/20 flex items-center justify-center">
              <CheckCircle2 className="text-brand-text" size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-extrabold">Proven Expertise: Past & Completed Research</h2>
              <p className="text-brand-muted">A track record of successful trial execution across key neurological indications.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                area: 'Multiple Sclerosis & Neuromuscular',
                trials: [
                  'Phase III Relapsing MS (Protocol M18-918, AbbVie)',
                  'Phase III Relapsing MS (Protocol M14-397, AbbVie)',
                  'Phase III Relapsing MS (Protocol EFC16034, Sanofi)',
                  'Phase III Advancing MS (Protocol CBAF312AUS02, Novartis)'
                ]
              },
              {
                area: 'Parkinson’s Disease & Movement Disorders',
                trials: [
                  'Phase III Motor Fluctuations (Protocol M15-736, AbbVie)',
                  'Phase III Psychosis in PD (Protocol ACP-103-063, Acadia)',
                  'Phase II Continuous Infusion (Protocol M20-098, AbbVie)',
                  'Phase II Motor Fluctuations (Protocol ITI-214-202, Intra-Cellular)'
                ]
              },
              {
                area: 'Alzheimer’s & Migraine Research',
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


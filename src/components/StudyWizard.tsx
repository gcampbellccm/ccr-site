import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Section, Button } from './UI';
import { ChevronLeft, ChevronRight, CheckCircle2, Microscope, Zap, Users, MapPin, ClipboardList, Send, Activity } from 'lucide-react';

interface StudyWizardProps {
  onClose: () => void;
}

export const StudyWizard: React.FC<StudyWizardProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    condition: '',
    ageRange: '',
    diagnosisYear: '',
    zipCode: '',
    travelDistance: '',
    name: '',
    email: '',
    phone: '',
  });

  const conditions = [
    { id: 'migraine', label: 'Migraine & Headache Disorders', icon: <Microscope size={24} /> },
    { id: 'ms', label: 'Multiple Sclerosis (RMS / MS)', icon: <Activity size={24} /> },
    { id: 'alzheimers', label: 'Alzheimer’s & Memory Impairment', icon: <Users size={24} /> },
    { id: 'parkinsons', label: 'Parkinson’s Disease & Movement Disorders', icon: <Zap size={24} /> },
    { id: 'other', label: 'Other Neurological Condition', icon: <ClipboardList size={24} /> },
  ];

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-brand-primary/10 rounded-3xl flex items-center justify-center text-brand-primary mx-auto mb-8">
              <ClipboardList size={40} />
            </div>
            <h2 className="text-3xl font-extrabold mb-4">Find the Right Study for You</h2>
            <p className="text-brand-muted mb-10 max-w-md mx-auto">
              Our interactive wizard helps match you with clinical trials that fit your health profile and preferences. This takes about 2 minutes.
            </p>
            <Button size="lg" onClick={nextStep} className="w-full sm:w-auto">
              Start Matching Process
            </Button>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 className="text-2xl font-extrabold mb-2">What condition are you interested in?</h3>
            <p className="text-brand-muted mb-8">Select the primary area for research participation.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {conditions.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setFormData({ ...formData, condition: c.id });
                    nextStep();
                  }}
                  className={`p-6 rounded-2xl border-2 text-left transition-all ${
                    formData.condition === c.id 
                      ? 'border-brand-primary bg-brand-primary/5' 
                      : 'border-brand-border hover:border-brand-primary/50 bg-white'
                  }`}
                >
                  <div className={`mb-4 ${formData.condition === c.id ? 'text-brand-primary' : 'text-brand-muted'}`}>
                    {c.icon}
                  </div>
                  <div className="font-bold">{c.label}</div>
                </button>
              ))}
            </div>
            <button onClick={prevStep} className="text-brand-muted font-bold text-sm flex items-center gap-2 hover:text-brand-text">
              <ChevronLeft size={16} /> Back
            </button>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 className="text-2xl font-extrabold mb-2">A few more details</h3>
            <p className="text-brand-muted mb-8">This helps us narrow down eligibility criteria.</p>
            <div className="space-y-6 mb-10">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Age Range</label>
                <select 
                  value={formData.ageRange}
                  onChange={(e) => setFormData({ ...formData, ageRange: e.target.value })}
                  className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all font-medium"
                >
                  <option value="">Select age range</option>
                  <option value="18-30">18 - 30</option>
                  <option value="31-50">31 - 50</option>
                  <option value="51-70">51 - 70</option>
                  <option value="71+">71+</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Year of Diagnosis (Approx)</label>
                <input 
                  type="text" 
                  placeholder="e.g. 2018"
                  value={formData.diagnosisYear}
                  onChange={(e) => setFormData({ ...formData, diagnosisYear: e.target.value })}
                  className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all"
                />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button onClick={prevStep} className="text-brand-muted font-bold text-sm flex items-center gap-2 hover:text-brand-text">
                <ChevronLeft size={16} /> Back
              </button>
              <Button onClick={nextStep} disabled={!formData.ageRange || !formData.diagnosisYear}>
                Continue <ChevronRight size={16} className="ml-2" />
              </Button>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 className="text-2xl font-extrabold mb-2">Location & Preferences</h3>
            <p className="text-brand-muted mb-8">Our site is located in Franklin, TN.</p>
            <div className="space-y-6 mb-10">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Your Zip Code</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="e.g. 37064"
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Willingness to Travel</label>
                <select 
                  value={formData.travelDistance}
                  onChange={(e) => setFormData({ ...formData, travelDistance: e.target.value })}
                  className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all font-medium"
                >
                  <option value="">Select distance</option>
                  <option value="25">Within 25 miles</option>
                  <option value="50">Within 50 miles</option>
                  <option value="100">Within 100 miles</option>
                  <option value="any">Willing to travel further</option>
                </select>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <button onClick={prevStep} className="text-brand-muted font-bold text-sm flex items-center gap-2 hover:text-brand-text">
                <ChevronLeft size={16} /> Back
              </button>
              <Button onClick={nextStep} disabled={!formData.zipCode || !formData.travelDistance}>
                Find Matches <Microscope size={16} className="ml-2" />
              </Button>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-2xl font-extrabold mb-2">We found potential matches!</h3>
            <p className="text-brand-muted mb-8">Based on your condition ({conditions.find(c => c.id === formData.condition)?.label}), you may be eligible for the following:</p>
            
            <div className="space-y-4 mb-10 text-left">
              {formData.condition === 'ms' ? (
                <>
                  <div className="bg-white p-6 rounded-2xl border-2 border-brand-primary/30 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block mb-1">Actively Enrolling • Phase IIIb/IV</span>
                        <h4 className="font-extrabold text-brand-text text-base">ENABLE: Briumvi (Ublituximab) in Relapsing MS</h4>
                      </div>
                      <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-full uppercase tracking-widest shrink-0">High Match</span>
                    </div>
                    <p className="text-xs text-brand-muted mb-4 leading-relaxed">
                      Evaluating 1-hour IV infusions of targeted Briumvi (Ublituximab) for adults (ages 18-65) diagnosed with Relapsing Multiple Sclerosis (RMS).
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-brand-accent">
                      <span className="flex items-center gap-1"><MapPin size={12} /> Franklin, TN Infusion Suite</span>
                      <span className="bg-brand-bg px-2 py-0.5 rounded text-brand-text">Protocol: TG1101-RMS406</span>
                      <span className="bg-amber-50 text-amber-900 border border-amber-200/80 px-2 py-0.5 rounded text-[10px] font-semibold">FDA-Approved • Routine Prior Auth</span>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-sm opacity-80">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-brand-text">Multiple Sclerosis Registry & Monitoring</h4>
                      <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full uppercase tracking-widest">Observational Match</span>
                    </div>
                    <p className="text-xs text-brand-muted mb-3 leading-relaxed">Longitudinal observational tracking and future protocol waitlist for emerging MS disease-modifying therapies.</p>
                  </div>
                </>
              ) : formData.condition === 'migraine' ? (
                <>
                  <div className="bg-white p-6 rounded-2xl border-2 border-brand-primary/30 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block mb-1">Actively Enrolling • Phase IIIb</span>
                        <h4 className="font-extrabold text-brand-text text-base">PHASES: Ubrelvy for Prodrome Acute Migraine</h4>
                      </div>
                      <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-full uppercase tracking-widest shrink-0">High Match</span>
                    </div>
                    <p className="text-xs text-brand-muted mb-4 leading-relaxed">
                      Evaluating Ubrelvy taken during the earliest prodrome warning phase before headache pain begins.
                    </p>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-brand-accent">
                      <MapPin size={12} /> Franklin, TN Facility • AbbVie (P25-590)
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block mb-1">Actively Enrolling • Phase II</span>
                        <h4 className="font-bold text-brand-text">EVOMMUNE: EVO756 for Migraine Prevention</h4>
                      </div>
                      <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded uppercase tracking-widest">Match</span>
                    </div>
                    <p className="text-xs text-brand-muted mb-2 leading-relaxed">Investigational oral targeted therapy for adult migraine prevention.</p>
                  </div>
                </>
              ) : formData.condition === 'alzheimers' ? (
                <>
                  <div className="bg-white p-6 rounded-2xl border-2 border-brand-primary/30 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider block mb-1">Actively Enrolling • Registry</span>
                        <h4 className="font-extrabold text-brand-text text-base">ALZ-NET: Alzheimer’s Network for Treatment & Diagnostics</h4>
                      </div>
                      <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-full uppercase tracking-widest shrink-0">High Match</span>
                    </div>
                    <p className="text-xs text-brand-muted mb-4 leading-relaxed">
                      Real-world clinical safety and cognitive registry for individuals receiving new FDA-approved therapeutics.
                    </p>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-brand-accent">
                      <MapPin size={12} /> Franklin, TN Facility • Protocol 4709
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-brand-text">Neurology Research Candidate Pool</h4>
                    <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded uppercase tracking-widest">Match</span>
                  </div>
                  <p className="text-xs text-brand-muted mb-4 leading-relaxed">
                    Our team conducts Phase II-IV trials across multiple neurological indications including Parkinson’s, tremor, and neurodegenerative disorders.
                  </p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-brand-accent">
                    <MapPin size={12} /> Franklin, TN Facility
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <Button size="lg" onClick={nextStep}>
                Connect with a Coordinator
              </Button>
              <button onClick={prevStep} className="text-brand-muted font-bold text-sm hover:text-brand-text">
                Refine my answers
              </button>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <h3 className="text-2xl font-extrabold mb-2">Let's Connect</h3>
            <p className="text-brand-muted mb-8">Provide your contact details so our team can reach out with more information.</p>
            <form className="space-y-4 mb-8">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-6 py-3 bg-gray-50 rounded-xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Email</label>
                  <input 
                    type="email" 
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-6 py-3 bg-gray-50 rounded-xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Phone</label>
                  <input 
                    type="tel" 
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-6 py-3 bg-gray-50 rounded-xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all"
                  />
                </div>
              </div>
            </form>
            <div className="flex flex-col gap-4">
              <Button size="lg" className="w-full flex items-center justify-center gap-2" onClick={onClose}>
                Submit Inquiry <Send size={18} />
              </Button>
              <p className="text-[10px] text-center text-brand-muted">
                By submitting, you agree to be contacted by Campbell Clinical Research regarding study opportunities. Your data is protected and confidential.
              </p>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-brand-text/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden"
      >
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gray-100">
          <motion.div 
            className="h-full bg-brand-primary"
            initial={{ width: '0%' }}
            animate={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        <div className="p-8 md:p-12">
          <div className="flex justify-between items-center mb-8">
            <div className="text-[10px] font-bold uppercase tracking-widest text-brand-primary">
              Step {step + 1} of 6
            </div>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-brand-muted hover:bg-brand-primary hover:text-white transition-all"
            >
              ✕
            </button>
          </div>

          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

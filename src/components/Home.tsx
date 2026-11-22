import React from 'react';
import { motion } from 'motion/react';
import { Section, Button } from './UI';
import { Shield, Users, Microscope, Zap, ChevronRight, ArrowRight, CheckCircle2, Activity } from 'lucide-react';

interface HomeProps {
  onPageChange: (page: string) => void;
  onOpenWizard: () => void;
}

export const Home: React.FC<HomeProps> = ({ onPageChange, onOpenWizard }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center px-4 sm:px-6 lg:px-10 overflow-hidden bg-brand-bg py-12 lg:py-0">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_340px] gap-8 lg:gap-10 items-stretch relative z-10">
          {/* Main Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 lg:p-16 rounded-2xl shadow-sm border border-brand-border flex flex-col justify-center"
          >
            <div className="text-brand-primary text-xs font-bold uppercase tracking-[1.5px] mb-4">
              Clinical Excellence in Neurology
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 text-brand-text tracking-[-1.5px]">
              Advancing Neuroscience through <br />Patient-Centered Research.
            </h1>
            <p className="text-base md:text-lg text-brand-muted mb-10 leading-relaxed max-w-xl">
              Leading the discovery of tomorrow's treatments for Multiple Sclerosis, Chronic Migraine, Alzheimer’s Disease, and Neuromuscular & Movement Disorders with institutional rigor and patient-centered care.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={onOpenWizard}>
                Find a Study
              </Button>
              <Button variant="secondary" size="lg" onClick={() => onPageChange('patients')}>
                Patient Participation
              </Button>
            </div>
          </motion.div>

          {/* Leadership Sidebar Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-10 rounded-2xl shadow-sm border border-brand-border flex flex-col"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-text mb-8 pb-4 border-b border-brand-border">
              Leadership & Team
            </h3>
            
            <div className="mb-8">
              <span className="text-brand-accent text-[11px] font-bold uppercase tracking-wider block mb-2">Founder & CEO</span>
              <div className="text-lg font-bold text-brand-text mb-2">Ernie Campbell, M.Eng.</div>
              <p className="text-xs text-brand-muted leading-relaxed">B.Sc. EE (The University of Alabama), M.Eng. Mgmt (Vanderbilt University). Leveraging Kaizen and Six Sigma principles to drive operational excellence and site efficiency.</p>
            </div>

            <div className="mb-8 pt-8 border-t border-dashed border-gray-200">
              <span className="text-brand-accent text-[11px] font-bold uppercase tracking-wider block mb-2">Principal Investigator</span>
              <div className="text-lg font-bold text-brand-text mb-2">Dr. Gretchen Campbell</div>
              <p className="text-xs text-brand-muted leading-relaxed">Board-Certified Neurologist. Former Associate Professor at Vanderbilt University. PI across major global neurology trials.</p>
            </div>

            <div className="pt-8 border-t border-dashed border-gray-200">
              <span className="text-brand-accent text-[11px] font-bold uppercase tracking-wider block mb-2">Clinical Operations</span>
              <div className="text-lg font-bold text-brand-text mb-2">Expert On-Site Support</div>
              <p className="text-xs text-brand-muted leading-relaxed">Our facility is staffed by board-certified sub-investigators and certified raters experienced in MDS-UPDRS, EDSS, and other neurological scales.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <Section className="bg-white">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
              A Trusted Partner in Clinical Excellence
            </h2>
            <p className="text-brand-muted mb-6 leading-relaxed">
              Campbell Clinical Research is a premium, neurology-focused research site dedicated to providing high-quality study execution and patient-centered clinical care. Owned by Ernie Campbell and led by Principal Investigator Dr. Gretchen Campbell, our site combines deep therapeutic expertise with operational professionalism.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <Shield className="text-brand-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-sm mb-1">Patient Safety</h4>
                  <p className="text-xs text-brand-muted">Rigorous oversight and patient-focused care.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Microscope className="text-brand-primary shrink-0" size={24} />
                <div>
                  <h4 className="font-bold text-sm mb-1">Data Integrity</h4>
                  <p className="text-xs text-brand-muted">Precise execution and quality documentation.</p>
                </div>
              </div>
            </div>
            <Button variant="ghost" className="group" onClick={() => onPageChange('about')}>
              Learn more about our team <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="space-y-4 pt-6 lg:pt-12">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=500" alt="Consultation Room" className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="bg-brand-accent p-8 rounded-2xl text-white">
                  <div className="text-4xl font-black mb-2">15+</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-80">Years Experience</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-brand-primary p-8 rounded-2xl text-white">
                  <div className="text-4xl font-black mb-2">PI</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-80">Led Research</div>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=500" alt="Patient Care" className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-4 pt-4 lg:pt-20">
                <div className="bg-brand-secondary p-8 rounded-2xl text-brand-text">
                  <div className="text-4xl font-black mb-2">95%</div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-80">Enrollment Goal Achievement</div>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" alt="Inviting Facility" className="w-full h-40 object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
        </div>
      </Section>

      {/* Specialties */}
      <Section className="bg-brand-bg">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Therapeutic Focus</h2>
          <p className="text-brand-muted">Our site specializes in complex neurology trials, with deep clinical expertise in Chronic Migraine, Multiple Sclerosis, Alzheimer’s, and Movement Disorders.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { 
              title: 'Migraine & Headache', 
              desc: 'Extensive experience in Phase II-IV prevention and acute treatment trials for episodic and chronic migraine.',
              icon: <Zap className="text-brand-primary" size={28} />
            },
            { 
              title: 'Multiple Sclerosis', 
              desc: 'Dedicated rapid-infusion suite and specialized monitoring for RMS disease-modifying therapies.',
              icon: <Activity className="text-brand-primary" size={28} />
            },
            { 
              title: 'Alzheimer’s & Memory', 
              desc: 'Specialized focus on MCI and early AD research, utilizing advanced biomarker and diagnostic protocols.',
              icon: <Microscope className="text-brand-primary" size={28} />
            },
            { 
              title: 'Parkinson’s & Movement', 
              desc: 'Expertise in Parkinson’s Disease motor fluctuations, tremor, and neurodegenerative movement disorders.',
              icon: <Users className="text-brand-primary" size={28} />
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -6 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="mb-5">{item.icon}</div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-brand-muted text-xs leading-relaxed mb-6">{item.desc}</p>
              </div>
              <button 
                className="text-brand-primary font-bold text-xs flex items-center gap-1.5 hover:gap-2.5 transition-all text-left"
                onClick={() => onPageChange('studies')}
              >
                View Studies <ChevronRight size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Patient Callout */}
      <Section className="bg-white overflow-hidden relative border-y border-brand-border">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/5 -skew-x-12 translate-x-1/2" />
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Join a Clinical Study</h2>
            <p className="text-brand-muted mb-8 leading-relaxed text-lg">
              Participating in a clinical trial gives you access to potential new treatments while helping advance medical science for future generations. Our team ensures the highest standards of safety and care.
            </p>
            <div className="space-y-4 mb-10">
              {['Access to new treatments', 'Expert medical monitoring', 'No cost to participate', 'Contribute to medical progress'].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-secondary" size={20} />
                  <span className="font-medium text-brand-text">{text}</span>
                </div>
              ))}
            </div>
            <Button variant="primary" size="lg" onClick={() => onPageChange('studies')}>
              View Active Studies
            </Button>
          </div>
          <div className="relative">
            <img 
              src="https://pics.ccrsite.com/Older%20lady%20talking%20to%20younger%20one%20grey%20hair.png" 
              alt="Elderly woman smiling while discussing a clinical trial with a research coordinator" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      {/* Sponsor Section */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Partnering with Sponsors & CROs</h2>
          <p className="text-brand-muted">We deliver reliable site execution, rapid recruitment, and high-quality data for industry-sponsored trials.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold mb-2">Rapid Startup</h4>
                <p className="text-xs text-brand-muted">Efficient regulatory and contracting processes.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold mb-2">Quality Data</h4>
                <p className="text-xs text-brand-muted">Experienced raters and coordinators on-site.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold mb-2">Patient Access</h4>
                <p className="text-xs text-brand-muted">Strong local physician referral network.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h4 className="font-bold mb-2">PI Oversight</h4>
                <p className="text-xs text-brand-muted">Active, hands-on leadership by Dr. Campbell.</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-2xl font-bold mb-6">Operational Excellence</h3>
            <p className="text-brand-muted mb-8">
              Campbell Clinical Research understands the needs of Sponsors and CROs. We provide a dedicated clinical research coordinator, experienced sub-investigators, and a facility equipped for complex neurology protocols. Our operational efficiency is further enhanced through our strategic partnership with <strong>KI Health Partners (TMO)</strong>.
            </p>
            <Button variant="outline" onClick={() => onPageChange('sponsors')}>
              View Site Capabilities
            </Button>
          </div>
        </div>
      </Section>

      {/* Community Recognition Section */}
      <Section className="bg-brand-bg py-20 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-6">
                Institutional Credibility
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-8 text-brand-text">A Trusted Voice in <br />the Community</h2>
              <p className="text-lg text-brand-muted leading-relaxed mb-6">
                Campbell Clinical Research is widely respected throughout Middle Tennessee. Our leadership is frequently invited to featured segments on local TV news stations to discuss the latest advancements in neurological medicine and clinical research.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm text-xs font-bold text-brand-muted uppercase">Featured on Local News</div>
                <div className="px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm text-xs font-bold text-brand-muted uppercase">Community Educator</div>
                <div className="px-4 py-2 bg-white rounded-lg border border-gray-200 shadow-sm text-xs font-bold text-brand-muted uppercase">Research Advocacy</div>
              </div>
            </div>
            <div className="flex-1 bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex items-center justify-center">
              <div className="text-center">
                <p className="text-brand-primary font-black text-xs uppercase tracking-widest mb-4 italic">As Seen On</p>
                <div className="flex items-center justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                   {/* Using generic placeholders to represent news segments */}
                   <div className="text-2xl font-black text-gray-400">NEWS CHANNEL</div>
                   <div className="h-12 w-px bg-gray-200" />
                   <div className="text-2xl font-black text-gray-400">METRO HEALTH</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-brand-primary text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8">Ready to make a difference?</h2>
          <p className="text-white/90 mb-10 text-lg">
            Whether you are a patient looking for options or a sponsor seeking a reliable research site, we are here to help.
          </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="secondary" size="lg" onClick={onOpenWizard}>
                Join a Study Wizard
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-primary" onClick={() => onPageChange('studies')}>
                Explore Studies
              </Button>
            </div>
        </div>
      </Section>
    </div>
  );
};

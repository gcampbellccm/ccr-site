import React from 'react';
import { motion } from 'motion/react';
import { Section, Button } from './UI';
import { HelpCircle, Info, Heart, Shield, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';

interface ForPatientsProps {
  onOpenWizard: () => void;
}

export const ForPatients: React.FC<ForPatientsProps> = ({ onOpenWizard }) => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-brand-bg py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-brand-text">
              Your Journey in <br /><span className="text-brand-primary">Clinical Research</span>
            </h1>
            <p className="text-xl text-brand-muted max-w-xl leading-relaxed mb-8">
              At Campbell Clinical Research, we put patients first. Discover how participating in a clinical trial can help advance neurology while providing you with expert care.
            </p>
            <Button size="lg" className="flex items-center gap-2" onClick={onOpenWizard}>
              Join a Study Wizard <ArrowRight size={18} />
            </Button>
          </motion.div>
          <div className="relative">
            <img 
              src="https://pics.ccrsite.com/Girl%20on%20road%20with%20backpack.png" 
              alt="Girl on road with backpack" 
              className="rounded-3xl shadow-xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* What is Clinical Research */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Info className="text-brand-primary" size={32} />
            <h2 className="text-3xl font-extrabold">What is Clinical Research?</h2>
          </div>
          <p className="text-brand-muted text-lg leading-relaxed mb-8">
            Clinical research is a branch of healthcare science that determines the safety and effectiveness of medications, devices, diagnostic products, and treatment regimens intended for human use. These may be used for prevention, treatment, diagnosis, or for relieving symptoms of a disease.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4">Why Participate?</h3>
              <ul className="space-y-4">
                {[
                  'Access to potential new treatments before they are widely available.',
                  'Expert medical care and monitoring during the study.',
                  'Helping others by contributing to medical research.',
                  'No cost for study-related care or medications.'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-brand-muted">
                    <CheckCircle2 className="text-brand-secondary shrink-0" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4">What to Expect</h3>
              <ul className="space-y-4">
                {[
                  'Initial screening to see if you qualify.',
                  'Detailed explanation of the study (Informed Consent).',
                  'Regular study visits and health assessments.',
                  'Ongoing communication with our research team.'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-brand-muted">
                    <CheckCircle2 className="text-brand-primary shrink-0" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Safety & Oversight */}
      <Section className="bg-white text-brand-text border-y border-brand-border">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-8">
              <Shield className="text-brand-primary" size={32} />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Your Safety is Our <br />Top Priority</h2>
            <p className="text-brand-muted text-lg leading-relaxed mb-8">
              Every clinical trial is governed by strict rules and regulations to protect participants. Our team, led by Dr. Gretchen Campbell, provides continuous monitoring and oversight throughout your participation.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-brand-primary mb-2">IRB Oversight</h4>
                <p className="text-sm text-brand-muted">Independent Review Boards monitor every study for ethical standards.</p>
              </div>
              <div>
                <h4 className="font-bold text-brand-primary mb-2">Informed Consent</h4>
                <p className="text-sm text-brand-muted">You will be fully informed of all risks and benefits before joining.</p>
              </div>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-brand-primary/5 rounded-3xl blur-3xl scale-75" />
            <img 
              src="https://pics.ccrsite.com/Thumbs%20Up%20Figure.png" 
              alt="Thumbs Up Figure" 
              className="relative z-10 rounded-3xl shadow-2xl max-h-[450px] w-auto"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <HelpCircle className="text-brand-primary mx-auto mb-6" size={48} />
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Frequently Asked Questions</h2>
          <p className="text-brand-muted">Find answers to common questions about clinical trial participation.</p>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { 
              q: 'Do I have to pay to participate?', 
              a: 'All study-specific medical exams, research visits, and protocol laboratory tests are provided at no charge. For investigational drug trials, study medication is provided at no cost. For post-market or registry studies of FDA-approved commercial medications (such as Briumvi), our clinical team assists in obtaining standard insurance prior authorization and manufacturer co-pay support just like in routine medical care. Many studies also offer compensation for time and travel.' 
            },
            { q: 'Can I leave a study after it has started?', a: 'Yes. Participation is completely voluntary. You can withdraw from a study at any time and for any reason without affecting your future medical care.' },
            { q: 'Will my personal information be kept private?', a: 'Yes. We follow strict HIPAA guidelines and protocol-specific privacy measures to ensure your personal and medical information remains confidential.' },
            { q: 'How long do studies typically last?', a: 'The duration varies significantly depending on the protocol. Some may last a few weeks, while others could span several years. We will discuss the specific timeline with you during the informed consent process.' }
          ].map((faq, i) => (
            <details key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-brand-text hover:bg-gray-50 transition-colors">
                {faq.q}
                <ChevronRight className="group-open:rotate-90 transition-transform" size={20} />
              </summary>
              <div className="p-6 pt-0 text-brand-muted text-sm leading-relaxed border-t border-gray-50">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="bg-brand-bg text-center">
        <div className="max-w-2xl mx-auto">
          <Heart className="text-brand-primary mx-auto mb-6" size={48} />
          <h2 className="text-3xl font-extrabold mb-6">Ready to Take the Next Step?</h2>
          <p className="text-brand-muted mb-10">
            Use our interactive wizard to see which studies might be a match for you, or contact our team directly.
          </p>
          <Button size="lg" className="w-full sm:w-auto" onClick={onOpenWizard}>
            Start the Study Wizard
          </Button>
        </div>
      </Section>
    </div>
  );
};

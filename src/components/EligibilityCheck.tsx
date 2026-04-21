import React, { useState } from 'react';
import { Section, Button } from './UI';
import { ArrowLeft, CheckCircle2, XCircle, ChevronRight, ClipboardCheck } from 'lucide-react';
import { Study } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface EligibilityCheckProps {
  study: Study;
  onBack: () => void;
  onComplete: () => void;
}

export const EligibilityCheck: React.FC<EligibilityCheckProps> = ({ study, onBack, onComplete }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);

  const questions = [
    {
      id: 1,
      text: `Have you been diagnosed with ${study.category} by a medical professional?`,
    },
    {
      id: 2,
      text: "Are you between the ages of 18 and 75?",
    },
    {
      id: 3,
      text: "Are you currently participating in any other clinical research studies?",
    },
    {
      id: 4,
      text: "Are you willing to attend regular study visits at our clinic in Franklin, TN?",
    }
  ];

  const handleAnswer = (answer: boolean) => {
    setAnswers({ ...answers, [step]: answer });
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  const isEligible = () => {
    // Simple logic: diagnosis=yes, age=yes, otherStudy=no, visits=yes
    return answers[0] === true && answers[1] === true && answers[2] === false && answers[3] === true;
  };

  if (isFinished) {
    const eligible = isEligible();
    return (
      <div className="pt-20 min-h-[80vh] flex items-center">
        <Section>
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-8 ${
                eligible ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'
              }`}
            >
              {eligible ? <CheckCircle2 size={40} /> : <ClipboardCheck size={40} />}
            </motion.div>
            
            <h2 className="text-3xl font-extrabold mb-6">
              {eligible ? 'Preliminary Match Found!' : 'Thank You for Your Interest'}
            </h2>
            
            <p className="text-brand-muted text-lg mb-10 leading-relaxed">
              {eligible 
                ? `Based on your responses, you may be a good candidate for the ${study.name}. The next step is a brief phone consultation with our clinical team.`
                : `Based on your responses, you may not be a direct match for this specific study at this time. However, we have other trials and would love to keep you in our database for future opportunities.`}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={onComplete}>
                {eligible ? 'Schedule Phone Screening' : 'Join Patient Database'}
              </Button>
              <Button variant="outline" size="lg" onClick={onBack}>
                Back to Study Details
              </Button>
            </div>
          </div>
        </Section>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="bg-brand-bg py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-brand-muted hover:text-brand-primary transition-colors mb-8 font-bold text-sm"
          >
            <ArrowLeft size={16} /> Back to Details
          </button>
          
          <h1 className="text-2xl font-extrabold text-brand-text mb-2">Eligibility Screening</h1>
          <p className="text-brand-muted font-bold text-sm uppercase tracking-wider">{study.name}</p>
        </div>
      </section>

      <Section>
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <div className="flex justify-between text-xs font-bold text-brand-muted mb-4 uppercase tracking-widest">
              <span>Question {step + 1} of {questions.length}</span>
              <span>{Math.round(((step + 1) / questions.length) * 100)}% Complete</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-brand-primary"
                initial={{ width: 0 }}
                animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-10 md:p-16 rounded-3xl border border-brand-border shadow-sm text-center"
            >
              <h2 className="text-2xl md:text-3xl font-extrabold mb-12 leading-tight">
                {questions[step].text}
              </h2>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                  onClick={() => handleAnswer(true)}
                  className="flex-1 py-6 px-8 rounded-2xl border-2 border-brand-border hover:border-brand-primary hover:bg-brand-primary/5 transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-primary/10 transition-colors">
                    <CheckCircle2 className="text-gray-400 group-hover:text-brand-primary" size={24} />
                  </div>
                  <span className="text-lg font-bold">Yes</span>
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className="flex-1 py-6 px-8 rounded-2xl border-2 border-brand-border hover:border-brand-primary hover:bg-brand-primary/5 transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-primary/10 transition-colors">
                    <XCircle className="text-gray-400 group-hover:text-brand-primary" size={24} />
                  </div>
                  <span className="text-lg font-bold">No</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Section>
    </div>
  );
};

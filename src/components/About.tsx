import React from 'react';
import { motion } from 'motion/react';
import { Section, Button } from './UI';
import { CheckCircle2, Award, BookOpen, Heart, ShieldCheck, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-brand-bg py-16 md:py-24 px-4 sm:px-6 border-b border-brand-border">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-brand-text leading-tight">Our Commitment to <br /><span className="text-brand-primary">Clinical Excellence</span></h1>
            <p className="text-xl text-brand-muted max-w-3xl mx-auto leading-relaxed">
              Campbell Clinical Research is a premier neurology-focused research site dedicated to advancing medical science through rigorous study execution and patient-centered clinical care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-8">Mission & Vision</h2>
            <p className="text-brand-muted mb-6 leading-relaxed">
              Our mission is to bridge the gap between innovative neurological research and patient care. We strive to be the most reliable and trusted clinical research site in the Southeast, known for our operational excellence and patient-centered approach.
            </p>
            <div className="space-y-6">
              {[
                { title: 'KI Health Partners (TMO)', desc: 'Our strategic partnership with KI Health Partners provides world-class trial management and operational oversight, ensuring seamless study execution.', icon: <Award className="text-brand-primary" /> },
                { title: 'Integrity', desc: 'Unwavering commitment to data accuracy and ethical research practices.', icon: <ShieldCheck className="text-brand-primary" /> },
                { title: 'Excellence', desc: 'Striving for the highest standards in every protocol we execute.', icon: <Zap className="text-brand-primary" /> },
              ].map((val, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{val.title}</h4>
                    <p className="text-sm text-brand-muted">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://pics.ccrsite.com/Tunnel%20Pic%20rev%201.png" 
              alt="Mission and Vision" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </Section>

      {/* Leadership Section */}
      <Section className="bg-brand-bg">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Our Leadership</h2>
          <p className="text-brand-muted">Campbell Clinical Research is built on a foundation of operational strength and clinical expertise.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Ernie Campbell */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-2xl bg-gray-100 overflow-hidden shrink-0">
                <img src="https://pics.ccrsite.com/Ernie-standing-in-hall-KCA-cropped-570x696.png" alt="Ernie Campbell" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">Founder & CEO</div>
                <h3 className="text-2xl font-extrabold mb-2">Ernie Campbell, M.Eng.</h3>
                <p className="text-brand-muted text-sm mb-6 leading-relaxed">
                  As Founder and CEO of Campbell Clinical Research and CEO of KCA Neurology, Ernie Campbell brings a unique blend of engineering precision and strategic leadership to the clinical research space. With a focus on operational efficiency, Ernie ensures that CCR operates as a premier, high-performance site, delivering institutional-grade results with streamlined execution.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">Vanderbilt University M.Eng.</span>
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">Six Sigma & Kaizen</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Dr. Gretchen Campbell */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-2xl bg-gray-100 overflow-hidden shrink-0">
                <img src="https://pics.ccrsite.com/GC%20AI%20white%20coat.png" alt="Dr. Gretchen Campbell" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="inline-block px-3 py-1 bg-brand-accent/10 text-brand-accent text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">Principal Investigator</div>
                <h3 className="text-2xl font-extrabold mb-2">Dr. Gretchen Campbell</h3>
                <p className="text-brand-muted text-sm mb-4 leading-relaxed">
                  Dr. Campbell is a Board-Certified Neurologist with over 20 years of clinical and research leadership. Formerly an Associate Professor at Vanderbilt, she has served as PI for over 50 global pharmaceutical trials, bringing institutional-grade depth to every protocol.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">Associate Prof (Former)</span>
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">50+ Global Trials</span>
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">Board-Certified</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Dr. Heather Horton */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-2xl bg-gray-100 overflow-hidden shrink-0">
                <img src="https://pics.ccrsite.com/Dr.%20HH%20Office%20background.png" alt="Dr. Heather Horton" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">Sub-Investigator</div>
                <h3 className="text-2xl font-extrabold mb-2">Heather Horton, MD, MBA</h3>
                <p className="text-brand-muted text-sm mb-6 leading-relaxed">
                  As a Sub-Investigator at CCR, Dr. Horton contributes her extensive expertise in neurological diagnostics and Physician Executive MBA background. She is an expert in Botox for chronic migraine and movement disorders.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">UT Knoxville PEMBA</span>
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">ABPN Diplomate</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Kemberlyne Cordero */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-2xl bg-gray-100 overflow-hidden shrink-0">
                <img src="https://pics.ccrsite.com/Gemini_Generated_Image_r5lvqmr5lvqmr5lv.png" alt="Kemberlyne Cordero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="inline-block px-3 py-1 bg-brand-accent/10 text-brand-accent text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">Research RN</div>
                <h3 className="text-2xl font-extrabold mb-2">Kemberlyne Cordero, BSN, RN</h3>
                <p className="text-brand-muted text-sm mb-6 leading-relaxed">
                  Kemberlyne is a full-time Research RN specializing in infusion therapy and IV dispensing of investigational products. With a background as a Medical ICU Nurse and Clinical Trial Associate at VUMC, she ensures the safe and precise administration of complex neurological treatments.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">IV Infusion Specialist</span>
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">Bilingual (English/Spanish)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          {/* Sydney Dawes */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-32 h-32 rounded-2xl bg-gray-100 overflow-hidden shrink-0">
                <img src="https://pics.ccrsite.com/1000000817.PNG" alt="Sydney Dawes" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="inline-block px-3 py-1 bg-brand-secondary/10 text-brand-secondary text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">Lead CRC</div>
                <h3 className="text-2xl font-extrabold mb-2">Sydney Dawes, B.Sc.</h3>
                <p className="text-brand-muted text-sm mb-6 leading-relaxed">
                  Sydney is a highly experienced Lead Clinical Research Coordinator with extensive expertise across Phase II-V neurology trials. She possesses documented mastery in over 30 clinical research platforms, including Medidata Rave (EDC/eCOA), Veeva, IQVIA, Zelta, and Signant Health.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">GCP & IATA Certified</span>
                  <span className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">C-SSRS & CDR Rater</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Community Recognition & Media */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-video bg-gray-900 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                <img 
                  src="https://picsum.photos/seed/news/1280/720" 
                  alt="CCR in the Community" 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center text-white shadow-lg animate-pulse">
                    <Zap size={32} />
                  </div>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[240px]">
                <div className="text-brand-primary font-black text-xs uppercase tracking-widest mb-1">Trusted Voice</div>
                <p className="text-xs text-brand-muted font-medium">Invited guest on local TV news speaking on neurological research advancements.</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-secondary/10 text-brand-secondary text-[10px] font-bold uppercase tracking-widest mb-6">
                Community Impact
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-8 text-brand-text">A Respected Voice in <br /><span className="text-brand-primary">Medical Research</span></h2>
              <p className="text-lg text-brand-muted leading-relaxed mb-6">
                Campbell Clinical Research is more than a clinical site; we are an active member of the Middle Tennessee healthcare community. Our leadership is frequently invited to discuss the importance of clinical trials and neurological health on local TV news stations.
              </p>
              <div className="space-y-4">
                {[
                  'Educating the public on Alzheimer’s and Migraine research.',
                  'Featured segments on major local news networks.',
                  'Trusted partner for local healthcare providers and specialists.',
                  'Advocating for patient access to innovative medical therapies.'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand-secondary shrink-0" size={20} />
                    <span className="font-bold text-brand-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Dr. Campbell Detailed CV Section */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <BookOpen className="text-brand-primary" size={32} />
            <h2 className="text-3xl font-extrabold">Clinical & Research Background</h2>
          </div>
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold mb-4 text-brand-primary">Professional Experience</h3>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 shrink-0" />
                  <div>
                    <p className="font-bold">Founding Member, KCA Neurology</p>
                    <p className="text-sm text-brand-muted">Franklin, Tennessee | 2008 – Present</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 shrink-0" />
                  <div>
                    <p className="font-bold">Associate Professor of Clinical Neurology, Vanderbilt University</p>
                    <p className="text-sm text-brand-muted">Nashville, Tennessee | 2003 – 2008</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-2 shrink-0" />
                  <div>
                    <p className="font-bold">Microbiologist, Southern Research Institute</p>
                    <p className="text-sm text-brand-muted">1991 – 1995</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-brand-primary">Research Expertise</h3>
              <p className="text-brand-muted mb-6">
                Dr. Campbell has served as a Principal Investigator and Sub-investigator across numerous industry-sponsored clinical trials, specializing in Multiple Sclerosis (MS), Chronic Migraine (CM), Alzheimer’s Disease (AD), and Neuromuscular and Movement Disorders.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="font-bold mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-brand-secondary" />
                    Trial Experience
                  </h4>
                  <p className="text-sm text-brand-muted">
                    Collaborated with leading global pharmaceutical companies including AbbVie, Novartis, Sanofi, Acadia, Ipsen Innovation, Intra-Cellular Therapies, and Lundbeck.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h4 className="font-bold mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-brand-secondary" />
                    Specialized Skills
                  </h4>
                  <p className="text-sm text-brand-muted">
                    Expertise in MDS-UPDRS, EDSS, and cognitive assessment batteries for Alzheimer’s and Parkinson’s research.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Study Team */}
      <Section className="bg-brand-text text-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Our Study Team</h2>
          <p className="text-gray-400">Our site capability is strengthened by a dedicated team of experienced research professionals.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Sub-Investigators', desc: 'Experienced physicians providing clinical oversight and support for complex protocols.' },
            { title: 'Certified Raters', desc: 'Highly trained professionals ensuring consistent and accurate data collection.' },
            { title: 'Clinical Research Coordinator', desc: 'Dedicated on-site support for seamless study execution and patient management.' },
          ].map((item, i) => (
            <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-xl font-bold mb-4 text-brand-secondary">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

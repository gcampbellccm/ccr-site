import React from 'react';
import { Section, Button } from './UI';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-brand-bg py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-brand-text">
            Get in <span className="text-brand-primary">Touch</span>
          </h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed">
            Whether you are a patient, caregiver, or sponsor, our team is ready to answer your questions and provide the information you need.
          </p>
        </div>
      </section>

      <Section className="-mt-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-6">
                <Phone size={24} />
              </div>
              <h3 className="font-bold mb-2">Call Us</h3>
              <p className="text-sm text-brand-muted mb-4">Our team is available Monday – Friday, 8am – 5pm.</p>
              <p className="text-lg font-extrabold text-brand-primary">(615) 555-0123</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center text-brand-accent mb-6">
                <Mail size={24} />
              </div>
              <h3 className="font-bold mb-2">Email Us</h3>
              <p className="text-sm text-brand-muted mb-4">We aim to respond to all inquiries within 24 hours.</p>
              <p className="text-lg font-extrabold text-brand-accent">info@campbellresearch.com</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 rounded-2xl bg-brand-secondary/10 flex items-center justify-center text-brand-secondary mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold mb-2">Visit Us</h3>
              <p className="text-sm text-brand-muted mb-4">Located in the heart of Franklin's medical district.</p>
              <p className="text-sm font-bold">4323 Carothers Parkway, Suite 609<br />Franklin, TN 37067</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-16 rounded-[2rem] shadow-xl border border-gray-100">
              <div className="flex items-center gap-3 mb-8">
                <MessageSquare className="text-brand-primary" size={28} />
                <h2 className="text-3xl font-extrabold">Send a Message</h2>
              </div>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Inquiry Type</label>
                    <select className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all font-medium">
                      <option>Patient Inquiry</option>
                      <option>Sponsor / CRO Inquiry</option>
                      <option>Physician Referral</option>
                      <option>General Question</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Condition / Disease State</label>
                    <select className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all font-medium">
                      <option value="">Select Disease State (Optional)</option>
                      <option value="ms">Multiple Sclerosis (RMS / MS)</option>
                      <option value="migraine">Migraine & Headache Disorders</option>
                      <option value="alzheimers">Alzheimer’s & Memory Impairment</option>
                      <option value="parkinsons">Parkinson’s Disease & Movement</option>
                      <option value="other">Other Neurological Condition</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Message</label>
                  <textarea 
                    rows={5} 
                    placeholder="How can we help you?" 
                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-transparent focus:border-brand-primary focus:bg-white focus:outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <Button size="lg" className="w-full flex items-center gap-2">
                  Send Message <Send size={18} />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Section>

      {/* Facility Visual & Navigation */}
      <Section className="pt-0">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-stretch">
          <div className="h-[500px] bg-gray-100 rounded-[2rem] overflow-hidden relative border border-gray-200 shadow-xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3232.062085732688!2d-86.83758362344737!3d35.90875221764619!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88647e307379761f%3A0xe655f462a67e41b3!2s4323%20Carothers%20Pkwy%20%23609%2C%20Franklin%2C%20TN%2037067!5e0!3m2!1sen!2sus!4v1713669600000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Campbell Clinical Research Location"
            ></iframe>
          </div>
          <div className="bg-brand-text rounded-[2rem] overflow-hidden shadow-xl flex flex-col">
            <div className="h-2/3 relative">
              <img 
                src="https://pics.ccrsite.com/WMC%20pic.png" 
                alt="Williamson Medical Center - CCR Facility Building" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-brand-secondary text-[10px] font-bold uppercase tracking-widest mb-1">Campus Location</div>
                <h3 className="text-xl font-bold text-white leading-tight">Located within Williamson Health Hospital</h3>
              </div>
            </div>
            <div className="p-8 flex-grow">
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Our site is located on the **6th Floor** of the hospital. For the easiest access, please enter through the main hospital entrance or the professional office building elevators.
              </p>
              <div className="flex items-center gap-3 text-white text-sm font-bold">
                <MapPin className="text-brand-primary" size={18} />
                Suite 609
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Office Hours */}
      <Section className="bg-brand-text text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-brand-secondary">
              <Clock size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold">Office Hours</h3>
              <p className="text-gray-400">Our administrative team is here to assist you.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-2">
            <div className="text-sm font-bold">Monday – Friday</div>
            <div className="text-sm text-brand-secondary">8:00 AM – 5:00 PM</div>
            <div className="text-sm font-bold">Saturday – Sunday</div>
            <div className="text-sm text-gray-500">Closed</div>
          </div>
        </div>
      </Section>
    </div>
  );
};

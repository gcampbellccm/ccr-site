import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onPageChange }) => {
  return (
    <footer className="bg-brand-bg border-t border-brand-border">
      {/* Stat Bar */}
      <div className="bg-brand-text text-white py-6 px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-center md:text-left">
        <div className="flex items-center"><span className="accent-dot"></span>Board-Certified Neurology Leadership</div>
        <div className="flex items-center"><span className="accent-dot"></span>Partnered with KI Health Partners (TMO)</div>
        <div className="flex items-center"><span className="accent-dot"></span>Franklin, Tennessee • Research Facility</div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-primary rounded flex items-center justify-center text-white font-extrabold text-xs">
                CCR
              </div>
              <div>
                <h2 className="text-lg font-bold leading-none tracking-tight text-brand-accent">
                  Campbell Clinical Research
                </h2>
              </div>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed">
              Advancing neurology through clinical excellence and patient-centered research. Led by Dr. Gretchen Campbell, PI.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-brand-primary hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-brand-text">Quick Links</h3>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li><button onClick={() => onPageChange('home')} className="hover:text-brand-primary transition-colors">Home</button></li>
              <li><button onClick={() => onPageChange('about')} className="hover:text-brand-primary transition-colors">About Us</button></li>
              <li><button onClick={() => onPageChange('patients')} className="hover:text-brand-primary transition-colors">For Patients</button></li>
              <li><button onClick={() => onPageChange('sponsors')} className="hover:text-brand-primary transition-colors">Site Capabilities</button></li>
              <li><button onClick={() => onPageChange('site-profile')} className="hover:text-brand-primary transition-colors">Site Profile (PDF)</button></li>
              <li><button onClick={() => onPageChange('studies')} className="hover:text-brand-primary transition-colors">Active Studies</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-brand-text">Contact Us</h3>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-primary shrink-0" />
                <span>4323 Carothers Parkway, Suite 609<br />Franklin, TN 37067</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-primary shrink-0" />
                <span>(615) 555-0123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-primary shrink-0" />
                <span>info@campbellresearch.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter/CTA */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-brand-text">Stay Informed</h3>
            <p className="text-sm text-brand-muted mb-4">Subscribe to our newsletter for the latest research updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white border border-brand-border rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-primary"
              />
              <button className="bg-brand-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-muted">
          <p>© {new Date().getFullYear()} Campbell Clinical Research. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">HIPAA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

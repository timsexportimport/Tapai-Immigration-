import { Globe, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-brand-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <Globe className="w-8 h-8 text-brand-gold" />
              <span className="text-2xl font-bold font-serif">Tapai</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted partner in global mobility. We specialize in PR, Work, Study, and Visit visas for the world's most sought-after destinations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-serif">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/services" className="hover:text-brand-gold transition-colors">Our Services</Link></li>
              <li><Link to="/countries" className="hover:text-brand-gold transition-colors">Countries We Serve</Link></li>
              <li><Link to="/eligibility" className="hover:text-brand-gold transition-colors">Eligibility Calculator</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Book a Consultation</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Success Stories</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-serif">Popular Services</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Canada PR Express Entry</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Australia Skilled Independent</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">UK Skilled Worker Visa</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Student Visa Assistance</Link></li>
              <li><Link to="#" className="hover:text-brand-gold transition-colors">Business & Investor Visas</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 font-serif">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-gold shrink-0 mt-1" />
                <span>123 Global Plaza, Financial District, London, UK</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-gold shrink-0" />
                <span>+44 20 7123 4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-gold shrink-0" />
                <span>info@tapaiimmigration.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          <p>© 2026 Tapai Immigration Services. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

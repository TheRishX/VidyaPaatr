import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, BookOpen, ChevronDown } from 'lucide-react';
import { AppStoreButtons } from './AppStoreButtons';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showDownloadDropdown, setShowDownloadDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Features', 'How It Works', 'Courses', 'Results', 'FAQs', 'Contact'];

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-lg border-b border-slate-200 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-brand-blue to-brand-gold p-1.5 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-brand-navy fill-brand-gold" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-slate-900">Vidyapaatr</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-sm font-medium text-slate-600 hover:text-brand-blue transition-colors">
              {link}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block relative">
          <button 
            onMouseEnter={() => setShowDownloadDropdown(true)}
            onMouseLeave={() => setShowDownloadDropdown(false)}
            className="flex items-center gap-2 bg-brand-blue hover:bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)]"
          >
            Download App <ChevronDown className="w-4 h-4" />
          </button>
          
          <AnimatePresence>
            {showDownloadDropdown && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                onMouseEnter={() => setShowDownloadDropdown(true)}
                onMouseLeave={() => setShowDownloadDropdown(false)}
                className="absolute right-0 top-full mt-2 p-3 glass rounded-2xl w-[320px] shadow-2xl origin-top-right"
              >
                <div className="scale-90 origin-top flex justify-center">
                  <AppStoreButtons showQr={false} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-slate-900 p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 overflow-hidden shadow-2xl"
          >
            <div className="p-6 flex flex-col gap-4">
              {links.map((link) => (
                <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-base font-medium text-slate-700 py-2 border-b border-slate-100" onClick={() => setIsOpen(false)}>
                  {link}
                </a>
              ))}
              <div className="pt-4 flex justify-center scale-90 origin-left">
                 <AppStoreButtons showQr={false} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

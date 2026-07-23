import { BookOpen, Twitter, Instagram, Linkedin, Youtube, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-[#040B1A] pt-20 pb-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-tr from-brand-blue to-brand-gold p-1.5 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-[#040B1A] fill-brand-gold" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-white">Vidyapaatr</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm mb-8 leading-relaxed">
              Empowering students with accessible, high-quality education through immersive and interactive mobile learning. Learn, grow, and achieve with Vidyapaatr.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-blue transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-violet transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-brand-blue transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-600 transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 font-display">Explore</h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">App Features</a></li>
              <li><a href="#how-it-works" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">How It Works</a></li>
              <li><a href="#courses" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">Learning Programs</a></li>
              <li><a href="#results" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">Student Results</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 font-display">Support</h4>
            <ul className="space-y-3">
              <li><a href="#faqs" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">FAQs</a></li>
              <li><a href="mailto:support@vidyapaatr.com" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">support@vidyapaatr.com</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">Help Center</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors flex items-center gap-1">Community <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 font-display">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-slate-400 hover:text-brand-cyan transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© Vidyapaatr. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors">Google Play</a>
            <span className="text-slate-700">•</span>
            <a href="#" className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors">App Store</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { LearnAnywhere } from './components/LearnAnywhere';
import { HowItWorks } from './components/HowItWorks';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-navy text-slate-50 selection:bg-brand-blue/30 pb-20 md:pb-0">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Stats />
        <LearnAnywhere />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      
      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-brand-navy/90 backdrop-blur-lg border-t border-white/10 md:hidden z-50">
        <a href="#download" className="flex items-center justify-center w-full bg-brand-blue hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition-colors">
          Download Vidyapaatr
        </a>
      </div>
    </div>
  );
}

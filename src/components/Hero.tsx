import { motion } from 'motion/react';
import { AppStoreButtons } from './AppStoreButtons';
import { PhoneMockup } from './PhoneMockup';
import { ShieldCheck, GraduationCap, Target, Video, BookOpen, LineChart } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-300/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-300/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-blue/20 bg-brand-blue/5 mb-6 backdrop-blur-sm"
            >
              <ShieldCheck className="w-4 h-4 text-brand-blue" />
              <span className="text-xs font-bold text-brand-blue tracking-wide uppercase">Trusted Educational Platform</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1] text-slate-900"
            >
              Learning That Fits in <span className="text-gradient block mt-2">Your Pocket.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Learn from expert educators, access quality resources, practice with mock tests, and track your progress — all with Vidyapaatr.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center lg:items-start"
            >
              <div className="scale-90 sm:scale-100 origin-left">
                <AppStoreButtons showQr={true} />
              </div>
              
              <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <p>Built for learners who want to move forward.</p>
              </div>
            </motion.div>
          </div>

          {/* 3D Visual Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative h-[500px] sm:h-[600px] flex items-center justify-center mt-10 lg:mt-0"
          >
            <PhoneMockup />
            
            {/* Floating feature cards (Hidden on very small mobile) */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex absolute top-[15%] left-0 lg:-left-12 glass px-4 py-3 rounded-2xl items-center gap-3 z-20 shadow-xl border border-slate-200/60"
            >
              <div className="bg-brand-blue/10 p-2 rounded-lg">
                <Video className="w-5 h-5 text-brand-blue" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 font-display">Live Classes</div>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="hidden sm:flex absolute bottom-[25%] right-0 lg:-right-8 glass px-4 py-3 rounded-2xl items-center gap-3 z-20 shadow-xl border border-slate-200/60"
            >
              <div className="bg-brand-violet/10 p-2 rounded-lg">
                <Target className="w-5 h-5 text-brand-violet" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 font-display">Mock Tests</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="hidden md:flex absolute top-[60%] left-4 lg:-left-4 glass px-4 py-3 rounded-2xl items-center gap-3 z-20 shadow-xl border border-slate-200/60"
            >
              <div className="bg-brand-gold/10 p-2 rounded-lg">
                <LineChart className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 font-display">Progress</div>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

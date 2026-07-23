import { motion } from 'motion/react';
import { AppStoreButtons } from './AppStoreButtons';
import { PhoneMockup } from './PhoneMockup';
import { Sparkles, GraduationCap, Target } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 mb-6"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-blue-200 tracking-wide uppercase">The Future of Education</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6"
            >
              Learning That Fits in <span className="text-gradient">Your Pocket.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-400 mb-8 leading-relaxed max-w-xl"
            >
              Learn from expert educators, access quality study resources, track your progress, and grow your future with Vidyapaatr.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <AppStoreButtons showQr={true} />
              
              <div className="mt-8 flex items-center gap-4 text-sm text-slate-400">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center overflow-hidden">
                       <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p>Trusted by <strong className="text-white">10,000+</strong> ambitious learners.</p>
              </div>
            </motion.div>
          </div>

          {/* 3D Visual Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <PhoneMockup />
            
            {/* Floating feature cards around the phone */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-4 lg:-left-12 glass px-4 py-3 rounded-2xl flex items-center gap-3 z-20"
            >
              <div className="bg-blue-500/20 p-2 rounded-lg">
                <GraduationCap className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Live Classes</div>
                <div className="text-xs text-slate-400">Daily sessions</div>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 -right-4 lg:-right-8 glass px-4 py-3 rounded-2xl flex items-center gap-3 z-20"
            >
              <div className="bg-violet-500/20 p-2 rounded-lg">
                <Target className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">Mock Tests</div>
                <div className="text-xs text-slate-400">Real-time analysis</div>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

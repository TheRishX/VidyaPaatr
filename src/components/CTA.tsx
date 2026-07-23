import { motion } from 'motion/react';
import { AppStoreButtons } from './AppStoreButtons';
import { Trophy, CheckCircle } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-gradient-to-br from-brand-navy via-blue-900 to-brand-violet border border-white/10 shadow-2xl">
          {/* Abstract background blobs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-cyan/20 blur-[100px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/20 blur-[100px] rounded-full pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center p-8 sm:p-12 md:p-16 lg:p-20">
            <div className="text-center lg:text-left">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight font-display"
              >
                Your Future Starts With <span className="text-gradient-gold block mt-2">One Download.</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-base sm:text-lg text-blue-100 mb-10 max-w-md mx-auto lg:mx-0"
              >
                Join Vidyapaatr today and turn every learning moment into measurable progress. Available now on your favorite devices.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex justify-center lg:justify-start"
              >
                <AppStoreButtons showQr={true} />
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="hidden lg:flex justify-center relative"
            >
              <div className="relative w-full max-w-sm xl:max-w-md">
                {/* Decorative glow behind image */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-brand-violet rounded-[2rem] transform rotate-3 scale-105 opacity-50 blur-lg"></div>
                
                {/* Main Image */}
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop" 
                  alt="Student using Vidyapaatr" 
                  className="relative z-10 w-full h-auto rounded-[2rem] shadow-2xl border border-white/10 object-cover aspect-[4/5]"
                />
                
                {/* Floating Card 1 */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-8 xl:-left-12 top-1/4 glass p-3 xl:p-4 rounded-2xl z-20 shadow-xl border border-white/20 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white font-display">Course Completed</div>
                    <div className="text-xs text-slate-300">Computer Course</div>
                  </div>
                </motion.div>
                
                {/* Floating Card 2 */}
                <motion.div 
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -right-4 xl:-right-8 bottom-1/4 glass p-3 xl:p-4 rounded-2xl z-20 shadow-xl border border-white/20 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white font-display">Top 1%</div>
                    <div className="text-xs text-slate-300">Weekly Leaderboard</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

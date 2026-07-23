import { motion } from 'motion/react';
import { Smartphone, Tablet, Laptop } from 'lucide-react';

export function LearnAnywhere() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-900/50 border-y border-white/5">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
             {/* Abstract representation of devices */}
             <div className="relative h-[400px] w-full flex items-center justify-center">
                {/* Laptop Back */}
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="absolute left-0 top-1/4 w-64 h-40 glass rounded-xl border border-slate-700 bg-slate-800 flex items-center justify-center shadow-2xl"
                >
                   <Laptop className="w-12 h-12 text-slate-600" />
                </motion.div>
                
                {/* Tablet Middle */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="absolute right-12 bottom-12 w-48 h-64 glass rounded-2xl border border-slate-700 bg-slate-800 flex items-center justify-center shadow-2xl z-10"
                >
                   <Tablet className="w-10 h-10 text-slate-600" />
                </motion.div>
                
                {/* Phone Front */}
                <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-64 glass rounded-3xl border border-blue-500/30 bg-gradient-to-b from-slate-800 to-slate-900 flex items-center justify-center shadow-2xl z-20"
                >
                   <div className="absolute inset-2 border border-white/5 rounded-[1.25rem] bg-slate-950 flex flex-col items-center pt-8">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mb-4">
                        <Smartphone className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="w-16 h-2 bg-slate-800 rounded-full mb-2"></div>
                      <div className="w-12 h-2 bg-slate-800 rounded-full"></div>
                   </div>
                </motion.div>
             </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Seamless learning across <span className="text-gradient">all your devices.</span></h2>
            <p className="text-slate-400 text-lg mb-8">
              Start a video lecture on your laptop, review notes on your tablet, and take a quick mock test on your phone during your commute. Vidyapaatr keeps your progress perfectly synced everywhere.
            </p>
            
            <ul className="space-y-4">
              {[
                { icon: <Smartphone className="w-5 h-5" />, text: "Native iOS and Android apps for mobile learning." },
                { icon: <Tablet className="w-5 h-5" />, text: "Optimized tablet interface for reading and note-taking." },
                { icon: <Laptop className="w-5 h-5" />, text: "Fully featured web platform for deep focus sessions." }
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-slate-300">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
                    {item.icon}
                  </div>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  );
}

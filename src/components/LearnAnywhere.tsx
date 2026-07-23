import { motion } from 'motion/react';
import { Smartphone, Tablet, Laptop } from 'lucide-react';

export function LearnAnywhere() {
  return (
    <section className="py-24 relative overflow-hidden bg-white border-y border-slate-200">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-violet/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 relative">
             {/* Abstract representation of devices */}
             <div className="relative h-[350px] sm:h-[450px] w-full flex items-center justify-center">
                {/* Laptop Back */}
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="absolute left-0 sm:left-4 top-1/4 w-56 sm:w-72 h-36 sm:h-48 glass rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center shadow-md"
                >
                   <Laptop className="w-12 h-12 text-slate-300" />
                </motion.div>
                
                {/* Tablet Middle */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="absolute right-12 sm:right-24 bottom-4 sm:bottom-12 w-40 sm:w-56 h-56 sm:h-72 glass rounded-2xl border border-slate-200 bg-white/90 flex items-center justify-center shadow-lg z-10 backdrop-blur-xl"
                >
                   <Tablet className="w-10 h-10 text-slate-400" />
                </motion.div>
                
                {/* Phone Front */}
                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute right-0 sm:right-4 top-1/3 w-28 sm:w-36 h-56 sm:h-72 glass rounded-[2rem] border-2 border-brand-blue/30 bg-gradient-to-b from-brand-navy to-[#040f26] flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20"
                >
                   <div className="absolute inset-1.5 border border-white/10 rounded-[1.6rem] bg-slate-950 flex flex-col items-center pt-8 overflow-hidden">
                      <div className="absolute top-2 w-10 h-1 bg-slate-800 rounded-full"></div>
                      <div className="w-12 h-12 bg-brand-blue/20 rounded-full flex items-center justify-center mb-4 mt-2 text-brand-cyan">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div className="w-16 h-2 bg-slate-800 rounded-full mb-2"></div>
                      <div className="w-12 h-2 bg-slate-800 rounded-full"></div>
                   </div>
                </motion.div>
             </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-slate-900">Study on your own <span className="text-gradient">schedule.</span></h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Vidyapaatr ensures your learning never stops. Whether you're commuting with your phone, taking detailed notes on your tablet, or focusing deeply on your laptop, your progress is perfectly synced across all devices.
            </p>
            
            <ul className="space-y-5">
              {[
                { icon: <Smartphone className="w-5 h-5" />, title: "Mobile App", text: "Native iOS and Android apps for on-the-go learning." },
                { icon: <Tablet className="w-5 h-5" />, title: "Tablet Optimized", text: "Expansive interfaces perfect for reading PDFs and e-books." },
                { icon: <Laptop className="w-5 h-5" />, title: "Web Platform", text: "Full-featured dashboard for deep, distraction-free study sessions." }
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-slate-700">
                  <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold mb-1 font-display">{item.title}</h4>
                    <span className="text-sm text-slate-500">{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  );
}

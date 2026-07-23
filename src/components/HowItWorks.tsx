import { motion } from 'motion/react';
import { DownloadCloud, Layers, Zap, Trophy } from 'lucide-react';

const steps = [
  {
    icon: <DownloadCloud className="w-6 h-6 text-blue-400" />,
    title: "Download App",
    desc: "Get Vidyapaatr from Play Store or App Store."
  },
  {
    icon: <Layers className="w-6 h-6 text-violet-400" />,
    title: "Choose Course",
    desc: "Select your goal from 30+ expert-led programs."
  },
  {
    icon: <Zap className="w-6 h-6 text-amber-400" />,
    title: "Learn Daily",
    desc: "Attend live classes and solve practice questions."
  },
  {
    icon: <Trophy className="w-6 h-6 text-emerald-400" />,
    title: "Achieve Goal",
    desc: "Track progress and ace your final examinations."
  }
];

export function HowItWorks() {
  return (
    <section id="programs" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Your path to <span className="text-gradient">success.</span></h2>
          <p className="text-slate-400 text-lg">Four simple steps to transform your educational journey.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 glass rounded-full flex items-center justify-center mb-6 relative z-10">
                <div className="absolute inset-2 bg-slate-800 rounded-full flex items-center justify-center">
                  {step.icon}
                </div>
                {/* Step Number Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-bold border-4 border-slate-950">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-slate-400 text-sm max-w-[200px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

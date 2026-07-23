import { motion } from 'motion/react';
import { Download, Compass, Activity, Trophy } from 'lucide-react';

const steps = [
  {
    icon: <Download className="w-6 h-6 text-brand-blue" />,
    title: "Download App",
    desc: "Get the Vidyapaatr app from Google Play or the App Store."
  },
  {
    icon: <Compass className="w-6 h-6 text-brand-cyan" />,
    title: "Explore Resources",
    desc: "Browse courses, live classes, and expert-curated materials."
  },
  {
    icon: <Activity className="w-6 h-6 text-brand-violet" />,
    title: "Learn & Practice",
    desc: "Attend classes, solve mock tests, and track your daily progress."
  },
  {
    icon: <Trophy className="w-6 h-6 text-brand-gold" />,
    title: "Achieve Goals",
    desc: "Reach your academic and career milestones with confidence."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-slate-900">Your Learning Journey, <span className="text-gradient">Simplified.</span></h2>
          <p className="text-slate-600 text-lg">Four steps to transform how you study.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-12 md:gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-slate-200/0 via-slate-200 to-slate-200/0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 glass rounded-full flex items-center justify-center mb-6 relative z-10 shadow-sm group-hover:scale-105 transition-transform duration-300 border border-slate-200">
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
                  {step.icon}
                </div>
                {/* Step Number Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center text-sm font-bold border-4 border-white text-white shadow-md">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 font-display">{step.title}</h3>
              <p className="text-slate-600 text-sm max-w-[220px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

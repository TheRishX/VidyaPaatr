import { motion } from 'motion/react';

const stats = [
  { value: "10,000+", label: "Ambitious Learners" },
  { value: "50+", label: "Expert Mentors" },
  { value: "95%", label: "Success Rate" },
  { value: "30+", label: "Specialized Courses" }
];

export function Stats() {
  return (
    <section className="py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="glass rounded-[3rem] p-8 md:p-12 relative overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/10 blur-[80px] pointer-events-none"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/5 relative z-10">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center px-4"
              >
                <div className="text-3xl md:text-5xl font-extrabold text-white mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-slate-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

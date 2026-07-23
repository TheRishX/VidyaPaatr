import { motion } from 'motion/react';
import { PlayCircle, BookMarked, Target, Brain, MessageCircleQuestion, BellRing, LineChart } from 'lucide-react';

const features = [
  {
    icon: <PlayCircle className="w-6 h-6 text-blue-400" />,
    title: "Live & Recorded Classes",
    description: "Access high-quality lectures anytime. Never miss a concept with our extensive library."
  },
  {
    icon: <Target className="w-6 h-6 text-violet-400" />,
    title: "Mock Tests & Quizzes",
    description: "Simulate real exam environments and benchmark your preparation effectively."
  },
  {
    icon: <Brain className="w-6 h-6 text-amber-400" />,
    title: "Personalized Learning",
    description: "Adaptive algorithms that tailor the study plan to your unique pace and goals."
  },
  {
    icon: <MessageCircleQuestion className="w-6 h-6 text-emerald-400" />,
    title: "Instant Doubt Solving",
    description: "Get answers from expert mentors within minutes. Overcome roadblocks instantly."
  },
  {
    icon: <BellRing className="w-6 h-6 text-rose-400" />,
    title: "Smart Notifications",
    description: "Stay on top of upcoming classes, test schedules, and assignment deadlines."
  },
  {
    icon: <LineChart className="w-6 h-6 text-cyan-400" />,
    title: "Performance Analytics",
    description: "Deep insights into your strengths and areas for improvement with visual charts."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need to <span className="text-gradient">succeed.</span></h2>
          <p className="text-slate-400 text-lg">Our app is packed with powerful tools designed specifically to make learning intuitive, engaging, and effective.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass p-8 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="w-14 h-14 bg-slate-800/50 rounded-2xl flex items-center justify-center mb-6 border border-white/5 group-hover:border-white/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

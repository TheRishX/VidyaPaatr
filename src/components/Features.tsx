import { motion } from 'motion/react';
import { Video, BookOpen, Target, Brain, MessageCircleQuestion, LineChart, BellRing, Users } from 'lucide-react';

const features = [
  {
    icon: <Video className="w-6 h-6 text-brand-cyan" />,
    title: "Live & Recorded Classes",
    description: "Learn from anywhere with high-quality streaming and a vast library of past lectures."
  },
  {
    icon: <BookOpen className="w-6 h-6 text-brand-blue" />,
    title: "Structured Study Materials",
    description: "Access curated notes, PDFs, and assignments designed by top subject matter experts."
  },
  {
    icon: <Target className="w-6 h-6 text-brand-violet" />,
    title: "Mock Tests & Quizzes",
    description: "Practice with exam-level questions and time limits to build your test-taking confidence."
  },
  {
    icon: <Brain className="w-6 h-6 text-brand-gold" />,
    title: "Personalized Learning Paths",
    description: "Adaptive algorithms that recommend topics based on your unique strengths and weaknesses."
  },
  {
    icon: <MessageCircleQuestion className="w-6 h-6 text-emerald-400" />,
    title: "Doubt-Solving Support",
    description: "Get unstuck quickly with dedicated Q&A sections and direct mentor interactions."
  },
  {
    icon: <LineChart className="w-6 h-6 text-rose-400" />,
    title: "Progress Analytics",
    description: "Track your daily study hours, test scores, and overall trajectory with beautiful charts."
  },
  {
    icon: <BellRing className="w-6 h-6 text-amber-500" />,
    title: "Daily Reminders",
    description: "Stay disciplined with smart notifications for upcoming live classes and test deadlines."
  },
  {
    icon: <Users className="w-6 h-6 text-indigo-400" />,
    title: "Expert Educators",
    description: "Learn directly from a curated roster of experienced teachers and industry mentors."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 relative z-10 bg-slate-100/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-slate-900">Everything You Need to <span className="text-gradient">Learn With Confidence.</span></h2>
          <p className="text-slate-600 text-lg">Our application is engineered to provide a comprehensive, distraction-free environment for serious students.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass p-6 md:p-8 rounded-3xl relative overflow-hidden group border border-slate-200 hover:border-brand-blue/30 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-5 shadow-sm border border-slate-100">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

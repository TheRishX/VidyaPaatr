import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Engineering Student",
    image: "https://i.pravatar.cc/150?img=47",
    content: "The live classes on Vidyapaatr completely changed how I study. The interactive UI and instant doubt-solving meant I never felt stuck. It's truly a premium learning experience."
  },
  {
    name: "Rahul Verma",
    role: "Medical Aspirant",
    image: "https://i.pravatar.cc/150?img=11",
    content: "I've tried many apps, but the performance analytics here are next level. It showed me exactly where I was losing marks in physics. Highly recommend to serious learners."
  },
  {
    name: "Ayesha Khan",
    role: "High School Junior",
    image: "https://i.pravatar.cc/150?img=43",
    content: "Having all my study materials, mock tests, and mentor access in one beautifully designed app makes studying so much less stressful. Vidyapaatr is a game changer."
  }
];

export function Testimonials() {
  return (
    <section id="success-stories" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Don't just take <span className="text-gradient">our word for it.</span></h2>
          <p className="text-slate-400 text-lg">See how Vidyapaatr is helping thousands of students achieve their dreams.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed mb-8 flex-1">
                "{test.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={test.image} alt={test.name} className="w-12 h-12 rounded-full border border-white/20" />
                <div>
                  <h4 className="font-bold text-white">{test.name}</h4>
                  <p className="text-xs text-slate-400">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

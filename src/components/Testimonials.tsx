import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Priya Sharma",
    course: "Medical Entrance Prep",
    image: "https://i.pravatar.cc/150?img=47",
    content: "The live classes on Vidyapaatr completely changed how I study. The interactive interface and instant doubt-solving meant I never felt stuck. I finally cracked my exam!"
  },
  {
    name: "Rahul Verma",
    course: "Engineering Mathematics",
    image: "https://i.pravatar.cc/150?img=11",
    content: "I've tried many apps, but the performance analytics here are next level. It showed me exactly where I was losing marks. Highly recommend to serious learners."
  },
  {
    name: "Ayesha Khan",
    course: "High School Board Exams",
    image: "https://i.pravatar.cc/150?img=43",
    content: "Having all my study materials, mock tests, and mentor access in one beautifully designed app makes studying so much less stressful. Vidyapaatr is a game changer."
  }
];

export function Testimonials() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight text-slate-900">Success Stories from <span className="text-gradient">Real Students.</span></h2>
          <p className="text-slate-600 text-lg">See how Vidyapaatr has transformed the learning experience.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((test, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl flex flex-col relative border border-slate-200 shadow-sm"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-200" />
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-8 flex-1 italic text-sm md:text-base">
                "{test.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={test.image} alt={`Photo of ${test.name}`} className="w-12 h-12 rounded-full border-2 border-brand-blue/20" />
                <div>
                  <h4 className="font-bold text-slate-900 font-display text-sm md:text-base">{test.name}</h4>
                  <p className="text-xs text-brand-blue">{test.course}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

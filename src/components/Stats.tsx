import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

function Counter({ value, suffix, label }: { value: number, suffix: string, label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // ms
      const end = value;
      // 60 fps
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center px-4 py-6">
      <div className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2 font-display">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm md:text-base text-slate-600 font-medium">{label}</div>
    </div>
  );
}

export function Stats() {
  const stats = [
    { value: 10000, suffix: "+", label: "Active Learners" },
    { value: 50, suffix: "+", label: "Expert Mentors" },
    { value: 30, suffix: "+", label: "Learning Programs" },
    { value: 95, suffix: "%", label: "Student Satisfaction" }
  ];

  return (
    <section id="results" className="py-16 relative z-10 bg-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="glass rounded-[2rem] md:rounded-[3rem] p-4 md:p-8 relative overflow-hidden border border-slate-200/60 shadow-lg">
          {/* Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-blue/5 blur-[80px] pointer-events-none"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 divide-x divide-slate-200 relative z-10">
            {stats.map((stat, index) => (
              <Counter key={index} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

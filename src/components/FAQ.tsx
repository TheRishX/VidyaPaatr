import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What is Vidyapaatr?",
    answer: "Vidyapaatr is a premium mobile learning platform designed to help students access expert-led classes, study materials, and mock tests to achieve their academic goals."
  },
  {
    question: "Is Vidyapaatr available on Android and iPhone?",
    answer: "Yes, the Vidyapaatr app is completely responsive and available for download natively on both the Google Play Store for Android devices and the Apple App Store for iOS devices."
  },
  {
    question: "What can I learn with the Vidyapaatr app?",
    answer: "Vidyapaatr offers 30+ specialized programs covering school curriculums, competitive exam preparations, and skill-based learning courses led by expert educators."
  },
  {
    question: "Does Vidyapaatr provide mock tests?",
    answer: "Absolutely. We provide extensive mock tests and quizzes that simulate real exam environments, complete with immediate scoring and deep performance analytics."
  },
  {
    question: "How do I download the Vidyapaatr app?",
    answer: "You can download it by clicking the 'Download App' buttons on this website, scanning the QR codes provided, or searching for 'Vidyapaatr' directly in your phone's app store."
  },
  {
    question: "Is Vidyapaatr suitable for exam preparation?",
    answer: "Yes, our curriculum and features like personalized learning paths, timed mock tests, and doubt-solving sections are meticulously designed for robust exam preparation."
  },
  {
    question: "Can I track my learning progress in the app?",
    answer: "Yes, the app features a dedicated analytics dashboard that tracks your daily study hours, test scores, subject-wise strengths, and areas needing improvement."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 font-display text-slate-900">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <p className="text-slate-600">Everything you need to know about the Vidyapaatr app.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`glass rounded-2xl border transition-colors duration-300 ${openIndex === index ? 'border-brand-blue/50 bg-white' : 'border-slate-200 hover:border-brand-blue/30'}`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-slate-900 pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-brand-blue' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100 mt-2 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

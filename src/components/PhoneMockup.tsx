import { motion } from 'motion/react';
import { PlayCircle, BookOpen, Trophy } from 'lucide-react';

export function PhoneMockup() {
  return (
    <div className="relative w-full max-w-[320px] mx-auto aspect-[1/2.1] perspective-1000">
      <motion.div
        animate={{
          y: [0, -15, 0],
          rotateX: [5, 2, 5],
          rotateY: [-5, -2, -5],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="w-full h-full rounded-[2.5rem] p-3 bg-white border-[8px] border-slate-200 shadow-2xl relative z-10 overflow-hidden"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Dynamic Screen Content */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-100 overflow-hidden rounded-[2rem]">
          {/* Status Bar Fake */}
          <div className="absolute top-0 inset-x-0 h-6 flex justify-between px-6 pt-2 z-20">
            <div className="text-[10px] font-bold text-slate-900">9:41</div>
            <div className="flex gap-1 items-center">
              <div className="w-3 h-2.5 bg-slate-900 rounded-sm"></div>
              <div className="w-3 h-2.5 bg-slate-900 rounded-sm"></div>
            </div>
          </div>

          {/* Notch Fake */}
          <div className="absolute top-0 inset-x-0 flex justify-center z-20">
            <div className="w-24 h-6 bg-slate-200 rounded-b-xl"></div>
          </div>

          {/* App UI Concept */}
          <div className="pt-14 px-4 h-full flex flex-col gap-4 relative z-10">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-brand-blue">Hello, Student!</p>
                <h3 className="font-bold text-lg text-slate-900">Your Dashboard</h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand-violet text-white border-2 border-white flex items-center justify-center font-bold text-sm shadow-sm">
                S
              </div>
            </div>

            {/* Main Featured Class */}
            <div className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl p-4 shadow-lg relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
              <div className="flex gap-2 items-center mb-2">
                <span className="px-2 py-0.5 bg-red-500 rounded text-[10px] font-bold uppercase tracking-wider text-white">Live</span>
                <span className="text-xs text-blue-100">Computer Course</span>
              </div>
              <h4 className="font-bold text-white mb-3">Web Development</h4>
              <button className="flex items-center gap-1 text-xs bg-white text-blue-900 px-3 py-1.5 rounded-full font-bold">
                <PlayCircle className="w-3 h-3" /> Join Now
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
               <div className="glass-card rounded-xl p-3">
                  <BookOpen className="w-5 h-5 text-brand-blue mb-2" />
                  <div className="font-bold text-sm text-slate-900">Notes</div>
                  <div className="text-[10px] text-slate-500">12 Pending</div>
               </div>
               <div className="glass-card rounded-xl p-3">
                  <Trophy className="w-5 h-5 text-brand-gold mb-2" />
                  <div className="font-bold text-sm text-slate-900">Tests</div>
                  <div className="text-[10px] text-slate-500">Avg 85%</div>
               </div>
            </div>
            
            <div className="flex-1 glass-card rounded-t-2xl p-4 mt-2 border-b-0 relative">
               <div className="absolute top-2 inset-x-0 flex justify-center"><div className="w-8 h-1 bg-slate-300 rounded-full"></div></div>
               <h4 className="font-bold text-sm text-slate-900 mt-2 mb-3">Today's Schedule</h4>
               <div className="flex gap-3 items-center border-b border-slate-100 pb-2">
                  <div className="text-xs text-slate-500 w-8">10AM</div>
                  <div className="bg-brand-blue/10 border border-brand-blue/20 rounded-lg px-3 py-1.5 flex-1">
                    <div className="text-xs font-bold text-brand-blue">Chemistry Review</div>
                  </div>
               </div>
            </div>
          </div>
          
          {/* Subtle reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none rounded-[2rem]"></div>
        </div>
      </motion.div>

      {/* Behind Phone Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full aspect-square bg-blue-500/20 blur-[60px] rounded-full z-0 pointer-events-none"></div>
    </div>
  );
}

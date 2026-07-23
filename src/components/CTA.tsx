import { motion } from 'motion/react';
import { AppStoreButtons } from './AppStoreButtons';
import { PhoneMockup } from './PhoneMockup';

export function CTA() {
  return (
    <section id="download" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-blue-900 to-violet-950 border border-white/10 shadow-2xl">
          {/* Abstract background blobs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/30 blur-[100px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-500/30 blur-[100px] rounded-full pointer-events-none -translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center p-8 md:p-16 lg:p-20">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
              >
                Your Learning Journey <span className="text-gradient-gold">Starts Today.</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-blue-100 mb-10 max-w-md"
              >
                Join thousands of students upgrading their skills. Download the Vidyapaatr app now and unlock your potential.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <AppStoreButtons showQr={true} />
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="hidden lg:flex justify-center"
            >
              <div className="scale-90 transform-gpu origin-center">
                <PhoneMockup />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

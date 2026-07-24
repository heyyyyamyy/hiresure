import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { complianceBadges } from '../data/other';

export default function Compliance() {
  return (
    <section className="py-24 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">Security & Compliance</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Your data privacy is our top priority.</h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We process sensitive personal information daily. That's why we've built our platform on a foundation of military-grade security and strict adherence to international data protection regulations. We don't compromise on compliance.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {complianceBadges.map((badge, index) => {
                const Icon = Icons[badge.icon as keyof typeof Icons] as React.ElementType;
                return (
                  <div key={index} className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <Icon className="w-8 h-8 text-slate-700 mb-3" />
                    <span className="text-sm font-semibold text-slate-900">{badge.name}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-slate-900 overflow-hidden relative p-8 flex flex-col justify-end">
              <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center"></div>
              <div className="relative z-10 bg-slate-800/80 backdrop-blur-md p-8 rounded-2xl border border-slate-700">
                <Icons.LockKeyhole className="w-12 h-12 text-blue-400 mb-6" />
                <h4 className="text-2xl font-bold text-white mb-2">End-to-End Encryption</h4>
                <p className="text-slate-300">All data in transit and at rest is secured using AES-256 encryption. We utilize strictly controlled access protocols to ensure maximum confidentiality.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

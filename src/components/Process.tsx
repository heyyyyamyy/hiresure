import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { processSteps } from '../data/other';

export default function Process() {
  return (
    <section id="process" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">How It Works</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">A seamless verification journey.</h3>
          <p className="text-lg text-slate-600">Our streamlined process minimizes friction for candidates while ensuring rigorous compliance and accuracy for you.</p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
          
          <div className="grid lg:grid-cols-6 gap-8 relative z-10">
            {processSteps.map((step, index) => {
              const Icon = Icons[step.icon as keyof typeof Icons] as React.ElementType;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center text-slate-500 group-hover:border-blue-600 group-hover:text-blue-600 shadow-sm transition-all duration-300 mb-6 relative">
                    <Icon size={28} />
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold border-4 border-slate-50">
                      {step.step}
                    </div>
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-slate-500">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

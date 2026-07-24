import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { services } from '../data/services';

export default function Services() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Comprehensive Verification Suite</h3>
          <p className="text-lg text-slate-600">From basic identity checks to executive due diligence, we offer a complete spectrum of background screening services.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 h-[600px] overflow-y-auto pr-2 custom-scrollbar space-y-2">
            {services.map((service) => {
              const Icon = Icons[service.icon as keyof typeof Icons] as React.ElementType;
              const isActive = activeService.id === service.id;
              return (
                <button
                  key={service.id}
                  onClick={() => setActiveService(service)}
                  className={`w-full text-left p-4 rounded-xl transition-all flex items-center gap-4 ${
                    isActive 
                      ? 'bg-white shadow-sm border border-blue-100 ring-1 ring-blue-500' 
                      : 'hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-50 text-blue-600' : 'bg-slate-200 text-slate-600'}`}>
                    <Icon size={20} />
                  </div>
                  <span className={`font-semibold ${isActive ? 'text-slate-900' : 'text-slate-600'}`}>
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-3xl p-8 lg:p-12 shadow-sm border border-slate-100 h-full"
              >
                <div className="flex items-center gap-4 mb-6">
                  {(() => {
                    const ActiveIcon = Icons[activeService.icon as keyof typeof Icons] as React.ElementType;
                    return (
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                        <ActiveIcon size={32} />
                      </div>
                    );
                  })()}
                  <h3 className="text-2xl font-bold text-slate-900">{activeService.title}</h3>
                </div>
                
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  {activeService.description}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Key Benefits</h4>
                    <ul className="space-y-3">
                      {activeService.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-600">
                          <Icons.CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Process</h4>
                    <ul className="space-y-3">
                      {activeService.process.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-600">
                          <div className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {i + 1}
                          </div>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
                    <Icons.Clock className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">Turnaround: {activeService.turnaroundTime}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
                    <Icons.FileText className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">{activeService.requiredDocuments.length} Docs Required</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

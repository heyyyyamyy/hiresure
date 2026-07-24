import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { industries } from '../data/industries';

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">Industries Served</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Tailored for your sector.</h3>
          <p className="text-lg text-slate-600">Every industry faces unique risks. Our verification matrices are customized to meet the specific compliance and security needs of your sector.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {industries.map((industry, index) => {
            const Icon = Icons[industry.icon as keyof typeof Icons] as React.ElementType;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 4) * 0.1 }}
                className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors mb-5">
                  <Icon size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">{industry.name}</h4>
                <p className="text-sm text-slate-500 leading-relaxed group-hover:text-slate-600 transition-colors">{industry.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

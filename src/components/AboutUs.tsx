import { motion } from 'motion/react';
import { Target, Eye, Shield, Award, Users, Globe } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">About HireSure.agency</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
              Establishing trust in a digital-first world.
            </h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Founded on the principle that trust is the foundation of every successful business relationship, HireSure.agency has grown into a global leader in background screening and identity verification. 
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We combine advanced artificial intelligence with rigorous human analysis to deliver verification reports that are faster, more accurate, and entirely compliant with global privacy laws.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Our Mission</h4>
                  <p className="text-sm text-slate-600 mt-1">To eliminate fraud and enable secure hiring decisions globally.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Our Vision</h4>
                  <p className="text-sm text-slate-600 mt-1">A world where professional trust is verified instantly.</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 pt-12">
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <Shield className="w-8 h-8 text-slate-800 mb-4" />
                <h4 className="text-3xl font-extrabold text-slate-900 mb-1">10M+</h4>
                <p className="text-sm font-medium text-slate-500">Verifications Completed</p>
              </div>
              <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-blue-900/20">
                <Globe className="w-8 h-8 text-blue-200 mb-4" />
                <h4 className="text-3xl font-extrabold mb-1">150+</h4>
                <p className="text-sm font-medium text-blue-100">Countries Covered</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl shadow-slate-900/20">
                <Users className="w-8 h-8 text-slate-400 mb-4" />
                <h4 className="text-3xl font-extrabold mb-1">5,000+</h4>
                <p className="text-sm font-medium text-slate-300">Enterprise Clients</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <Award className="w-8 h-8 text-slate-800 mb-4" />
                <h4 className="text-3xl font-extrabold text-slate-900 mb-1">99.9%</h4>
                <p className="text-sm font-medium text-slate-500">Accuracy Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Trusted by HR leaders.</h3>
          <p className="text-lg text-slate-600">See what our clients have to say about their experience with HireSure.agency.</p>
        </div>

        <div className="flex overflow-x-auto pb-12 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar snap-x snap-mandatory gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-[320px] md:min-w-[400px] snap-center bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-10 h-10 text-blue-200 mb-6" />
                <p className="text-slate-700 text-lg leading-relaxed mb-8">"{testimonial.content}"</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                <p className="text-sm text-slate-500">{testimonial.role}, {testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';

const logos = [
  { name: 'Stripe', url: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' },
  { name: 'IBM', url: 'https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg' },
  { name: 'Deloitte', url: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Deloitte.svg' },
  { name: 'Rippling', url: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Rippling_logo.svg' },
  { name: 'Deel', url: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Deel_Logo.svg' },
];

export default function TrustedBy() {
  return (
    <section className="py-12 border-b border-slate-200 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-wider mb-8">
          Trusted by compliance-driven companies worldwide
        </p>
        <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-center h-12"
            >
              <img src={logo.url} alt={`${logo.name} logo`} className="h-8 md:h-10 object-contain" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

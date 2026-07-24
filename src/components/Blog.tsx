import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { blogs } from '../data/other';

export default function Blog() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-3">Insights</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Latest from our blog.</h3>
            <p className="text-lg text-slate-600">Expert advice on compliance, hiring trends, and security.</p>
          </div>
          <button className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 group">
            View all articles <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.slice(0, 3).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col h-full"
            >
              <div className="rounded-3xl overflow-hidden mb-6 relative aspect-[3/2]">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                <span>{post.author}</span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                {post.title}
              </h4>
              <p className="text-slate-600 line-clamp-3 mb-4 flex-grow">
                {post.excerpt}
              </p>
              <span className="text-blue-600 font-semibold text-sm flex items-center group-hover:underline">
                Read article
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

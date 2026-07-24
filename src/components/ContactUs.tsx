import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export default function ContactUs() {
  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-64 bg-slate-900"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 text-white pt-8">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-3">Contact Us</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4">Let's discuss your verification needs.</h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-900/5 border border-slate-100">
            <h4 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h4>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white" placeholder="Doe" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Work Email</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white" placeholder="john@company.com" />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">Company Name</label>
                  <input type="text" id="company" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white" placeholder="Acme Inc." />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">How can we help?</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white resize-none" placeholder="Tell us about your volume and specific requirements..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors shadow-sm">
                Request a Demo
              </button>
            </form>
          </div>

          <div className="space-y-6 mt-8 lg:mt-0">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 mb-1">Email Us</h5>
                  <p className="text-slate-600 mb-2">Our friendly team is here to help.</p>
                  <a href="mailto:hello@hiresure.agency" className="text-blue-600 font-semibold hover:underline">hello@hiresure.agency</a>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 mb-1">Call Us</h5>
                  <p className="text-slate-600 mb-2">Mon-Fri from 8am to 5pm.</p>
                  <a href="tel:+18001234567" className="text-blue-600 font-semibold hover:underline">+1 (800) 123-4567</a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 mb-1">Office</h5>
                  <p className="text-slate-600">100 Trust Avenue, Suite 400<br/>San Francisco, CA 94107</p>
                </div>
              </div>
            </div>

            <a href="#" className="flex items-center justify-center gap-3 w-full py-4 px-6 bg-[#25D366] hover:bg-[#20b858] text-white rounded-2xl font-bold transition-colors shadow-sm">
              <MessageSquare className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

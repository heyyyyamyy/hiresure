import Navigation from './components/Navigation';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Industries from './components/Industries';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import Compliance from './components/Compliance';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      <Navigation />
      <main>
        <Hero />
        <TrustedBy />
        <AboutUs />
        <Services />
        <Industries />
        <WhyChooseUs />
        <Process />
        <Compliance />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Blog />
        <ContactUs />
      </main>
      <Footer />
    </div>
  );
}


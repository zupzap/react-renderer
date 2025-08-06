import React, { useState, FC, FormEvent } from 'react';

// Since we can't configure tailwind.config.js, we'll add custom animations via a style tag.
const CustomStyles = () => (
  <style>{`
    @keyframes transaction-flow {
      0% { transform: translateX(-100%); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateX(100%); opacity: 0; }
    }
    @keyframes shield-flash {
      0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
      50% { box-shadow: 0 0 40px 15px rgba(59, 130, 246, 0.7); }
    }
    @keyframes fraud-pulse {
      0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
      70% { transform: scale(1.1); box-shadow: 0 0 10px 15px rgba(239, 68, 68, 0); }
      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
    }
    .animate-transaction-flow { animation: transaction-flow 4s linear infinite; }
    .animate-shield-flash { animation: shield-flash 4s ease-in-out infinite; animation-delay: 1.8s; }
    .animate-fraud-pulse { animation: fraud-pulse 1.5s ease-out infinite; }
    html {
      scroll-behavior: smooth;
    }
  `}</style>
);

// --- SVG ICONS ---
const ShieldIcon: FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3A5.25 5.25 0 0012 1.5zm-3.75 5.25a3.75 3.75 0 107.5 0v3h-7.5v-3z" clipRule="evenodd" />
  </svg>
);

const CheckIcon: FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" >
    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
  </svg>
);

// --- HEADER & NAVIGATION ---
const Header: FC = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-slate-950/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex justify-between items-center text-white">
          <a href="#" className="flex items-center gap-2">
            <ShieldIcon className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">ShieldPay</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-gray-300">
            <a href="#features" className="hover:text-blue-400 transition-colors duration-300">Features</a>
            <a href="#case-studies" className="hover:text-blue-400 transition-colors duration-300">Case Studies</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors duration-300">Contact</a>
          </div>
          <a href="#contact" className="hidden md:inline-block bg-blue-500 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/20">
            Request a Demo
          </a>
        </nav>
      </div>
    </header>
  );
};

// --- HERO SECTION ---
const HeroSection: FC = () => (
  <section className="relative bg-slate-950 text-white pt-32 pb-20 md:pt-48 md:pb-32">
    <div className="absolute inset-0 bg-grid-slate-800/20 [mask-image:linear-gradient(to_bottom,white_10%,transparent_100%)]"></div>
    <div className="container mx-auto px-6 text-center">
      <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
        Stop Fraud in Milliseconds.
        <br />
        <span className="text-blue-400">Not Your Revenue.</span>
      </h1>
      <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8">
        ShieldPay's real-time AI analyzes every transaction with 99.7% accuracy, 
        protecting you from fraud without impacting the customer experience.
      </p>
      <div className="flex justify-center gap-4 mb-16">
        <a href="#contact" className="bg-blue-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/30 text-lg">
          Get a Demo
        </a>
        <a href="#features" className="bg-slate-800 text-slate-200 font-semibold py-3 px-8 rounded-lg hover:bg-slate-700 transition-all duration-300">
          Learn More
        </a>
      </div>
      <FraudVisualization />
    </div>
  </section>
);

// --- FRAUD VISUALIZATION ---
const FraudVisualization: FC = () => (
  <div className="relative w-full max-w-4xl mx-auto h-40 mt-16 p-4 bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl shadow-slate-900">
    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-16 h-full flex items-center justify-center">
       <div className="w-16 h-16 rounded-full bg-blue-500/20 animate-shield-flash flex items-center justify-center">
          <ShieldIcon className="w-8 h-8 text-blue-300" />
       </div>
    </div>

    {/* Transactions */} 
    <div className="absolute top-1/4 w-3 h-3 rounded-full bg-green-400 animate-transaction-flow" style={{ animationDelay: '0s' }}></div>
    <div className="absolute top-1/2 w-3 h-3 rounded-full bg-green-400 animate-transaction-flow" style={{ animationDelay: '0.5s' }}></div>
    <div className="absolute top-3/4 w-3 h-3 rounded-full bg-green-400 animate-transaction-flow" style={{ animationDelay: '1s' }}></div>
    <div className="absolute top-1/3 w-3 h-3 rounded-full bg-green-400 animate-transaction-flow" style={{ animationDelay: '2.5s' }}></div>
    
    {/* Fraudulent Transaction - stopped by shield */}
    <div className="absolute top-[45%] w-4 h-4 rounded-full bg-red-500 animate-fraud-pulse" style={{ animationDelay: '0.2s', left: '50%', transform: 'translateX(-50%)' }}></div>
  </div>
);

// --- SOCIAL PROOF (LOGOS) ---
const SocialProof: FC = () => (
  <section className="bg-slate-900 py-12">
    <div className="container mx-auto px-6">
      <h3 className="text-center text-slate-400 font-medium text-sm tracking-widest uppercase mb-6">Trusted by Industry Leaders</h3>
      <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60">
        <p className="text-2xl font-semibold text-slate-500">Urban Threads</p>
        <p className="text-2xl font-semibold text-slate-500">Gadget Galaxy</p>
        <p className="text-2xl font-semibold text-slate-500">FreshFare</p>
        <p className="text-2xl font-semibold text-slate-500">Quantum SaaS</p>
        <p className="text-2xl font-semibold text-slate-500">GlobeTrot</p>
      </div>
    </div>
  </section>
);

// --- FEATURES SECTION ---
const featuresData = [
  {
    title: 'Real-Time Detection',
    description: 'Our AI analyzes thousands of data points in under 50ms to identify and block fraudulent transactions before they happen.',
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  },
  {
    title: 'Unmatched Accuracy',
    description: 'With a 99.7% success rate, we drastically reduce chargebacks while minimizing false positives, ensuring your legitimate customers are never blocked.',
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  },
  {
    title: 'Seamless Integration',
    description: 'Integrate ShieldPay with just a few lines of code. Our developer-friendly API and extensive documentation get you up and running in hours.',
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>
  },
];

const FeaturesSection: FC = () => (
  <section id="features" className="bg-slate-950 py-20 sm:py-28">
    <div className="container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why ShieldPay is Different</h2>
        <p className="text-slate-300 text-lg">We don't just block fraud. We provide the intelligence and speed you need to grow your business safely.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {featuresData.map((feature, index) => (
          <div key={index} className="bg-slate-900 p-8 rounded-xl border border-slate-800 transform hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-blue-500/10 text-blue-400 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-slate-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- CASE STUDIES (TESTIMONIALS) ---
const testimonialsData = [
  {
    quote: '"ShieldPay cut our fraud losses by 75% in the first quarter. The integration was seamless, and the impact on our bottom line was immediate. It's a must-have for any serious e-commerce platform."',
    name: 'Sarah Chen',
    title: 'CTO, Urban Threads',
    stat: '75% Reduction in Fraud'
  },
  {
    quote: '"The 99.7% accuracy claim is real. We\'ve seen a significant drop in customer complaints about false declines. Our conversion rates are up, and our support team is happier."',
    name: 'David Lee',
    title: 'Head of E-commerce, Gadget Galaxy',
    stat: '8% Increase in Approvals'
  }
];

const CaseStudiesSection: FC = () => (
  <section id="case-studies" className="bg-slate-900 py-20 sm:py-28">
     <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Proven Results with Major Retailers</h2>
          <p className="text-slate-300 text-lg">Don't just take our word for it. See how we've helped businesses like yours thrive.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className="bg-slate-950 p-8 rounded-xl border border-slate-800 flex flex-col justify-between">
              <div>
                 <p className="text-blue-400 text-2xl font-bold mb-4">{testimonial.stat}</p>
                 <blockquote className="text-slate-300 italic text-lg mb-6">{testimonial.quote}</blockquote>
              </div>
              <div>
                <p className="font-bold text-white">{testimonial.name}</p>
                <p className="text-slate-400">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
     </div>
  </section>
);

// --- CONTACT / CTA SECTION ---
const ContactSection: FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-slate-950 py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-8 md:p-12 lg:p-16 shadow-2xl shadow-blue-900/20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Secure Your Revenue?</h2>
              <p className="text-slate-300 text-lg mb-6">Get a personalized demo of ShieldPay and see how our AI-powered fraud detection can protect your business and boost your approval rates.</p>
              <ul className="space-y-3 text-slate-200">
                <li className="flex items-center gap-3"><CheckIcon className="w-6 h-6 text-green-400" /><span>Reduce chargebacks by up to 80%</span></li>
                <li className="flex items-center gap-3"><CheckIcon className="w-6 h-6 text-green-400" /><span>Increase transaction approval rates</span></li>
                <li className="flex items-center gap-3"><CheckIcon className="w-6 h-6 text-green-400" /><span>Live in hours, not weeks</span></li>
              </ul>
            </div>
            <div>
              {submitted ? (
                <div className="text-center bg-slate-800 p-8 rounded-lg">
                   <CheckIcon className="w-16 h-16 text-green-400 mx-auto mb-4" />
                   <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                   <p className="text-slate-300">Our team will be in touch shortly to schedule your demo.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="sr-only">Your Name</label>
                    <input type="text" name="name" id="name" placeholder="Your Name" required value={formData.name} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition" />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">Work Email</label>
                    <input type="email" name="email" id="email" placeholder="Work Email" required value={formData.email} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition" />
                  </div>
                  <div>
                    <label htmlFor="company" className="sr-only">Company Name</label>
                    <input type="text" name="company" id="company" placeholder="Company Name" required value={formData.company} onChange={handleChange} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:outline-none transition" />
                  </div>
                  <button type="submit" className="w-full bg-blue-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-blue-500/30 text-lg">
                    Request My Demo
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---
const Footer: FC = () => (
  <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
    <div className="container mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <ShieldIcon className="w-6 h-6 text-slate-500" />
          <span className="text-lg font-semibold text-slate-300">ShieldPay</span>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} ShieldPay, Inc. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---
export default function App() {
  return (
    <>
      <CustomStyles />
      <div className="bg-slate-950 font-sans">
        <Header />
        <main>
          <HeroSection />
          <SocialProof />
          <FeaturesSection />
          <CaseStudiesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

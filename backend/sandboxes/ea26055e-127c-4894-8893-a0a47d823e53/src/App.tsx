import React, { useState, useEffect, useRef } from 'react';

// --- SVG ICON COMPONENTS --- //
// Using functional components for SVGs for better reusability and to keep the JSX clean.

const ShieldCheckIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3A5.25 5.25 0 0012 1.5zm-3.75 5.25a3.75 3.75 0 017.5 0v3h-7.5v-3zM10.03 15.03a.75.75 0 010 1.06l-1.72 1.72a.75.75 0 11-1.06-1.06l1.72-1.72a.75.75 0 011.06 0zm3.72-1.06a.75.75 0 011.06 0l1.72 1.72a.75.75 0 11-1.06 1.06l-1.72-1.72a.75.75 0 010-1.06z" clipRule="evenodd" />
  </svg>
);

const ZapIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.11-4.789 9.25a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.004.001a.752.752 0 01-.214 0l-.004-.001z" />
  </svg>
);

const ChartBarIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

const MenuIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

const XIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);


// --- ANIMATED FRAUD VISUALIZATION COMPONENT --- //
const FraudVisualization = () => {
  const [dots, setDots] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const generateDots = () => {
      const newDots = Array.from({ length: 150 }).map((_, i) => {
        const style = {
          animationDuration: `${Math.random() * 5 + 3}s`,
          animationDelay: `${Math.random() * 4}s`,
        };
        const isFraud = Math.random() < 0.05; // 5% chance to be a 'fraud' dot
        const className = `w-1.5 h-1.5 rounded-full animate-pulse ${isFraud ? 'bg-red-500' : 'bg-cyan-400'}`;
        return <div key={i} className={className} style={style}></div>;
      });
      setDots(newDots);
    };
    generateDots();
  }, []);

  return (
    <div className="relative w-full h-full flex flex-wrap gap-2 items-center justify-center p-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
        {dots}
    </div>
  );
};


// --- HEADER / NAVIGATION COMPONENT --- //

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Features', id: 'features' },
    { name: 'Case Studies', id: 'case-studies' },
    { name: 'Pricing', id: 'pricing' },
  ];

  return (
    <header className="bg-slate-900/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-white tracking-wider flex items-center">
          <ShieldCheckIcon className="w-7 h-7 mr-2 text-cyan-400"/>
          ShieldPay
        </div>
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map(link => (
            <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-slate-300 hover:text-cyan-400 transition-colors duration-300">
              {link.name}
            </button>
          ))}
          <button onClick={() => scrollToSection('contact')} className="bg-cyan-500 text-slate-900 font-bold py-2 px-4 rounded-md hover:bg-cyan-400 transition-all duration-300 shadow-lg shadow-cyan-500/20">
            Request a Demo
          </button>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-slate-800">
          <nav className="px-6 pt-2 pb-4 flex flex-col space-y-2">
            {navLinks.map(link => (
              <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-left text-slate-300 hover:text-cyan-400 py-2 transition-colors duration-300">
                {link.name}
              </button>
            ))}
            <button onClick={() => scrollToSection('contact')} className="mt-2 bg-cyan-500 text-slate-900 font-bold py-2 px-4 rounded-md hover:bg-cyan-400 transition-all duration-300">
              Request a Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};


// --- HERO SECTION --- //

const HeroSection = () => {
    const scrollToContact = () => {
        const element = document.getElementById('contact');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
    
    return (
      <section id="hero" className="bg-slate-900 pt-32 pb-20 md:pt-48 md:pb-32 text-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Stop Fraud in Milliseconds. <span className="text-cyan-400">Not After the Fact.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-xl mx-auto md:mx-0">
              ShieldPay's AI-powered platform detects and blocks fraudulent transactions with 99.7% accuracy, protecting your revenue in real time before the damage is done.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button onClick={scrollToContact} className="bg-cyan-500 text-slate-900 font-bold py-3 px-8 rounded-md hover:bg-cyan-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30">
                Request a Demo
              </button>
              <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="bg-slate-800 text-slate-200 font-bold py-3 px-8 rounded-md hover:bg-slate-700 transition-colors duration-300">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative h-80 md:h-96 -mx-6 md:mx-0 bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700">
            <FraudVisualization />
            <div className="absolute top-4 left-4 p-2 bg-red-600/80 text-white text-xs font-mono rounded-md shadow-lg">[FRAUD DETECTED - BLOCKED]</div>
            <div className="absolute bottom-4 right-4 p-2 bg-green-500/80 text-white text-xs font-mono rounded-md shadow-lg">[TRANSACTION SECURE]</div>
          </div>
        </div>
      </section>
    );
};


// --- SOCIAL PROOF / LOGOS --- //

const LogosSection = () => {
  const logos = [
    { name: 'GlobalMart', src: 'GLOBALMART' },
    { name: 'FashionForward', src: 'FashionForward' },
    { name: 'TechSolutions', src: 'TechSolutions' },
    { name: 'e-Emporium', src: 'e-EMPORIUM' },
    { name: 'NextGen Retail', src: 'NextGen Retail' }
  ];

  return (
    <section className="bg-slate-800 py-12">
      <div className="container mx-auto px-6">
        <p className="text-center text-slate-400 font-medium">Trusted by the world's leading e-commerce platforms and retailers</p>
        <div className="mt-8 flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {logos.map(logo => (
            <div key={logo.name} className="text-slate-500 text-xl font-semibold tracking-wider">
              {logo.src}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// --- FEATURES SECTION --- //

const FeaturesSection = () => {
  const features = [
    {
      icon: <ZapIcon className="w-8 h-8 text-cyan-400" />,
      title: 'Millisecond Response Time',
      description: 'Analyze and block threats in under 50ms, ensuring a frictionless experience for legitimate customers.'
    },
    {
      icon: <ShieldCheckIcon className="w-8 h-8 text-cyan-400" />,
      title: '99.7% Detection Accuracy',
      description: 'Our adaptive AI models are trained on billions of data points to catch even the most sophisticated fraud patterns.'
    },
    {
      icon: <ChartBarIcon className="w-8 h-8 text-cyan-400" />,
      title: 'Actionable Insights Dashboard',
      description: 'Gain a clear view of transaction trends, attack vectors, and performance metrics to inform your strategy.'
    }
  ];

  return (
    <section id="features" className="bg-slate-900 py-20 md:py-32 text-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">Protect Your Revenue, Not Just Your Data</h2>
          <p className="mt-4 text-lg text-slate-300">ShieldPay goes beyond simple checks. We provide a comprehensive security layer that actively boosts your bottom line.</p>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-12 text-center">
          {features.map(feature => (
            <div key={feature.title} className="bg-slate-800/50 p-8 rounded-lg border border-slate-700 transform hover:-translate-y-2 transition-transform duration-300">
              <div className="inline-block p-4 bg-slate-700 rounded-full">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- CASE STUDIES / TESTIMONIALS --- //

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: '"ShieldPay cut our chargeback rates by 85% in the first quarter. The integration was seamless, and the impact on our bottom line was immediate. It is an essential part of our stack now."',
      name: 'Eleanor Vance',
      title: 'VP of E-commerce, GlobalMart',
      image: 'https://i.pravatar.cc/100?u=a042581f4e29026704d'
    },
    {
      quote: '"The real-time nature of ShieldPay is a game-changer. We can see and stop fraud as it happens, not a week later. False positives are incredibly low, so our genuine customers are never affected."',
      name: 'Marcus Holloway',
      title: 'Head of Security, FashionForward',
      image: 'https://i.pravatar.cc/100?u=a042581f4e29026705d'
    }
  ];

  return (
    <section id="case-studies" className="bg-slate-800 py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">From Industry Leaders</h2>
          <p className="mt-4 text-lg text-slate-300">See how major retailers have transformed their security and profitability with ShieldPay.</p>
        </div>
        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <figure key={index} className="bg-slate-900 p-8 rounded-lg shadow-lg flex flex-col">
              <blockquote className="flex-grow text-slate-300 text-lg italic">{testimonial.quote}</blockquote>
              <figcaption className="mt-6 flex items-center">
                <img className="w-14 h-14 rounded-full object-cover" src={testimonial.image} alt={testimonial.name} />
                <div className="ml-4">
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-slate-400">{testimonial.title}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- PRICING / CTA SECTION --- //

const PricingSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="bg-slate-900 py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center bg-slate-800/50 border border-slate-700 rounded-lg p-10 md:p-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Transparent, Usage-Based Pricing</h2>
          <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
            Our pricing scales with your business. No hidden fees, no long-term contracts. Only pay for the value you receive. Protect your business from fraud for a fraction of the cost.
          </p>
          <div className="mt-10">
             <button onClick={scrollToContact} className="bg-cyan-500 text-slate-900 font-bold py-3 px-8 rounded-md hover:bg-cyan-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/30 text-lg">
                Get a Custom Quote
              </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- CONTACT FORM --- //

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would handle form submission here (e.g., API call)
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="contact" className="bg-slate-800 py-20 md:py-32">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold">Thank You!</h2>
          <p className="mt-4 text-lg text-slate-300">Our team has received your request and will be in touch shortly to schedule your demo.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-slate-800 py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Eliminate Fraud?</h2>
          <p className="mt-4 text-lg text-slate-300">Request a personalized demo to see ShieldPay in action. See how we can secure your transactions and boost your revenue.</p>
        </div>
        <div className="mt-12 max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="fullName" className="sr-only">Full Name</label>
              <input type="text" name="fullName" id="fullName" required placeholder="Full Name" className="w-full bg-slate-700 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Work Email</label>
              <input type="email" name="email" id="email" required placeholder="Work Email" className="w-full bg-slate-700 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
             <div>
              <label htmlFor="company" className="sr-only">Company Name</label>
              <input type="text" name="company" id="company" required placeholder="Company Name" className="w-full bg-slate-700 border border-slate-600 rounded-md py-3 px-4 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
            <div>
              <button type="submit" className="w-full bg-cyan-500 text-slate-900 font-bold py-3 px-8 rounded-md hover:bg-cyan-400 transition-all duration-300 shadow-lg shadow-cyan-500/30">
                Schedule My Demo
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};


// --- FOOTER --- //

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-lg font-bold text-white tracking-wider flex items-center mb-4 md:mb-0">
                <ShieldCheckIcon className="w-6 h-6 mr-2 text-cyan-400"/>
                ShieldPay
            </div>
          <div className="text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} ShieldPay, Inc. All rights reserved.</p>
            <p className="text-sm mt-1">A secure future for online commerce.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};


// --- MAIN APP COMPONENT --- //

function App() {
  return (
    <div className="bg-slate-900">
      <Header />
      <main>
        <HeroSection />
        <LogosSection />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import React, { useState, useEffect, useCallback } from 'react';

// --- TYPE DEFINITIONS ---
interface TimeSlot {
  day: string;
  time: string;
}

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatarUrl: string;
}

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular: boolean;
}

interface Notification {
  message: string;
  type: 'success' | 'error';
}

// --- SVG ICONS ---
const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const Logo: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`flex items-center space-x-2 ${className}`}>
        <svg className="w-8 h-8 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l-2 2m0 0l-2-2m2 2V12m6-1.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
        </svg>
        <span className="font-bold text-2xl text-white">MeetFlow</span>
    </div>
);


// --- DATA MOCKS ---
const testimonialsData: Testimonial[] = [
  {
    quote: "MeetFlow saved my sanity. I used to spend hours cross-referencing calendars. Now, our team's scheduling is flawless and automatic.",
    name: "Sarah Johnson",
    title: "CTO, Innovate Inc.",
    avatarUrl: "https://i.pravatar.cc/150?u=sarahjohnson"
  },
  {
    quote: "The AI conflict detection is a game-changer. It's like having a personal assistant for the entire company. Double bookings are a thing of the past.",
    name: "Michael Chen",
    title: "VP of Operations, Synergize Corp.",
    avatarUrl: "https://i.pravatar.cc/150?u=michaelchen"
  },
  {
    quote: "As a startup founder, my time is my most valuable asset. MeetFlow eliminated scheduling headaches and let me focus on growing the business.",
    name: "Jessica Rodriguez",
    title: "Founder, QuickStart Solutions",
    avatarUrl: "https://i.pravatar.cc/150?u=jessicarodriguez"
  }
];

const pricingData: PricingPlan[] = [
  {
    name: "Starter",
    price: "$29",
    description: "For small teams just getting started.",
    features: ["Up to 10 users", "AI Conflict Detection", "Shared Calendars", "Basic Analytics"],
    isPopular: false
  },
  {
    name: "Business",
    price: "$79",
    description: "For growing companies that need more power.",
    features: ["Up to 50 users", "Advanced AI Suggestions", "Priority Support", "Integration APIs", "Team-wide Analytics"],
    isPopular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with specific needs.",
    features: ["Unlimited Users", "Dedicated Account Manager", "On-premise Option", "Custom Integrations", "Security Audits"],
    isPopular: false
  }
];

// --- COMPONENTS ---

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Logo />
        <a href="#pricing" className="bg-indigo-500 text-white font-semibold px-5 py-2 rounded-lg hover:bg-indigo-600 transition-colors duration-300">Get Started</a>
      </nav>
    </header>
  );
};

const InteractiveCalendar: React.FC = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const times = ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
  
  const initialBusySlots = [
    { day: 'Mon', time: '11:00' },
    { day: 'Tue', time: '14:00' },
    { day: 'Tue', time: '15:00' },
    { day: 'Wed', time: '9:00' },
    { day: 'Thu', time: '12:00' },
    { day: 'Fri', time: '10:00' },
    { day: 'Fri', time: '16:00' },
  ];

  const [busySlots] = useState<Set<string>>(new Set(initialBusySlots.map(s => `${s.day}-${s.time}`)));
  const [notification, setNotification] = useState<Notification | null>(null);

  const handleSlotClick = useCallback((day: string, time: string) => {
    const slotId = `${day}-${time}`;
    if (busySlots.has(slotId)) {
      setNotification({ message: `AI detected a conflict at ${time}. Try 15:00 on Wednesday.`, type: 'error' });
    } else {
      setNotification({ message: `Slot at ${time} is available! Meeting scheduled.`, type: 'success' });
    }
  }, [busySlots]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <div className="w-full max-w-2xl bg-gray-800/50 border border-gray-700 rounded-xl p-4 md:p-6 shadow-2xl backdrop-blur-lg">
      <div className="grid grid-cols-6 gap-2 text-center text-xs md:text-sm font-semibold text-gray-400">
        <div className="p-2"></div>
        {days.map(day => <div key={day} className="p-2">{day}</div>)}
      </div>
      <div className="grid grid-cols-6 gap-2 mt-2">
        {times.map(time => (
          <React.Fragment key={time}>
            <div className="flex items-center justify-center text-xs md:text-sm text-gray-400 font-mono">{time}</div>
            {days.map(day => {
              const isBusy = busySlots.has(`${day}-${time}`);
              return (
                <button 
                  key={`${day}-${time}`}
                  onClick={() => handleSlotClick(day, time)}
                  aria-label={`Schedule meeting on ${day} at ${time}`}
                  className={`h-12 md:h-14 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 ${isBusy ? 'bg-red-500/30 cursor-not-allowed' : 'bg-gray-700 hover:bg-indigo-500'}`}
                >
                  {isBusy && <span className="text-white/70 text-xs">Busy</span>}
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      {notification && (
        <div className={`mt-4 p-3 rounded-lg text-sm text-center font-medium ${notification.type === 'success' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
          {notification.message}
        </div>
      )}
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            End double bookings. <span className="text-indigo-400">Forever.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0">
            MeetFlow's AI analyzes your team's calendars to find the perfect meeting time, eliminating scheduling conflicts before they happen.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start space-x-4">
            <a href="#pricing" className="bg-indigo-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-indigo-600 transition-transform duration-300 hover:scale-105">Start Free Trial</a>
            <a href="#testimonials" className="bg-gray-700 text-white font-semibold px-8 py-3 rounded-lg hover:bg-gray-600 transition-transform duration-300 hover:scale-105">See Reviews</a>
          </div>
        </div>
        <div>
          <InteractiveCalendar />
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">Loved by overbooked executives</h2>
        <p className="text-lg text-gray-400 text-center mb-12 max-w-2xl mx-auto">Don't just take our word for it. Here's what our users are saying.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <div key={index} className="bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700">
              <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4 border-2 border-indigo-400"/>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">Simple, transparent pricing</h2>
        <p className="text-lg text-gray-400 text-center mb-12 max-w-2xl mx-auto">Choose the plan that's right for your team's size and needs.</p>
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {pricingData.map((plan, index) => (
            <div key={index} className={`relative bg-gray-800 p-8 rounded-xl shadow-lg border ${plan.isPopular ? 'border-indigo-500' : 'border-gray-700'} flex flex-col`}>
              {plan.isPopular && <span className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Most Popular</span>}
              <h3 className="text-2xl font-bold text-white text-center">{plan.name}</h3>
              <p className="text-4xl font-extrabold text-white text-center my-4">{plan.price}<span className="text-base font-normal text-gray-400">{plan.price !== 'Custom' && '/mo'}</span></p>
              <p className="text-gray-400 text-center mb-6 h-12">{plan.description}</p>
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-300">
                    <CheckIcon className="w-5 h-5 text-green-400 mr-3" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button aria-label={`Choose ${plan.name} plan`} className={`w-full mt-auto font-semibold py-3 rounded-lg transition-colors duration-300 ${plan.isPopular ? 'bg-indigo-500 text-white hover:bg-indigo-600' : 'bg-gray-700 text-white hover:bg-gray-600'}`}>
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-8 text-center text-gray-400">
        <Logo className="justify-center mb-4"/>
        <p>&copy; {new Date().getFullYear()} MeetFlow. All rights reserved.</p>
        <p className="text-sm mt-2">Stop the conflicts, start the flow.</p>
      </div>
    </footer>
  )
}

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

export default App;

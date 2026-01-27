
import React from 'react';
import { 
  Droplets, 
  Wrench, 
  Clock, 
  ShieldCheck, 
  Hammer, 
  Search, 
  Flame, 
  PhoneCall,
  Menu,
  X,
  ChevronRight,
  Star,
  Zap,
  CheckCircle2,
  Calendar,
  MapPin,
  Navigation,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Music2
} from 'lucide-react';
import { ServiceItem, Testimonial } from './types';

// Utility for lazy rendering components as they enter the viewport
const LazySection = ({ children, minHeight = "400px", id }: { children: React.ReactNode, minHeight?: string, id?: string }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const sectionRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '200px' } // Load slightly before it comes into view
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id={id} style={{ minHeight: isVisible ? 'auto' : minHeight }}>
      {isVisible ? children : <div className="w-full h-full flex items-center justify-center bg-black/20" />}
    </section>
  );
};

// Components
const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#3ecf8e] rounded-md flex items-center justify-center">
              <Droplets className="text-black w-5 h-5" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">AquaPro<span className="text-[#3ecf8e]">Elite</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#process" className="hover:text-white transition-colors">How it works</a>
            <a href="#reviews" className="hover:text-white transition-colors">Reviews</a>
            <a href="#contact" className="bg-[#3ecf8e] hover:bg-[#34b27b] text-black px-4 py-2 rounded-md transition-all font-semibold">Book Consultation</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white" aria-label="Toggle menu">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black border-b border-white/10 px-4 py-6 space-y-4">
          <a href="#services" onClick={() => setIsOpen(false)} className="block text-lg hover:text-[#3ecf8e]">Services</a>
          <a href="#process" onClick={() => setIsOpen(false)} className="block text-lg hover:text-[#3ecf8e]">How it works</a>
          <a href="#reviews" onClick={() => setIsOpen(false)} className="block text-lg hover:text-[#3ecf8e]">Reviews</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block text-lg hover:text-[#3ecf8e]">Contact</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block w-full text-center bg-[#3ecf8e] text-black py-3 rounded-md font-bold">Book Now</a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    {/* Background Image Container */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1920&auto=format&fit=crop" 
        alt="Modern plumbing background" 
        className="w-full h-full object-cover object-right opacity-60 md:opacity-100"
        // @ts-ignore
        fetchpriority="high" // Prioritize the hero image load for LCP
      />
      {/* Dark Overlays for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent md:block hidden" />
      <div className="absolute inset-0 bg-black/70 md:hidden block" />
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#3ecf8e]/10 rounded-full blur-[120px]" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column Content */}
        <div className="text-left max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs mb-8">
            <span className="bg-[#3ecf8e] text-black px-1.5 py-0.5 rounded font-bold">NEW</span>
            <span className="text-gray-400">24/7 Emergency Dispatch is now live</span>
            <ChevronRight className="w-3 h-3 text-gray-500" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
            Fixing the flow <br />
            <span className="text-gradient">Scale to every home</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-lg">
            Premium plumbing infrastructure for your residence and business. 
            Instant emergency dispatch, leak-proof guarantees, and smart home water integration.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a href="#contact" className="px-8 py-4 bg-[#3ecf8e] text-black font-bold rounded-md hover:bg-[#34b27b] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#3ecf8e]/10">
              <Calendar className="w-4 h-4" /> Schedule Visit
            </a>
            <a href="#services" className="px-8 py-4 bg-white/5 text-white font-medium border border-white/10 rounded-md hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              Explore Services
            </a>
          </div>

          <div className="mt-16 flex flex-wrap gap-8 grayscale opacity-40">
            <div className="text-xs font-bold flex items-center gap-2">TRUSTPILOT <Star className="fill-current w-3 h-3" /> 4.9</div>
            <div className="text-xs font-bold">GOOGLE REVIEWS</div>
            <div className="text-xs font-bold">YELP ELITE</div>
          </div>
        </div>

        {/* Right Column (Empty to let background show on desktop) */}
        <div className="hidden md:block"></div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services: ServiceItem[] = [
    {
      id: 'leak',
      title: 'Leak Detection',
      description: 'AI-powered acoustic sensors to find hidden leaks before they damage your structure.',
      icon: <Search className="w-6 h-6 text-[#3ecf8e]" />,
      features: ['99% Accuracy', 'Non-invasive', 'Deep Scan'],
      imageUrl: 'https://images.unsplash.com/photo-1744193844550-dbbb783093ab?w=800&auto=format&fit=crop&q=75'
    },
    {
      id: 'drain',
      title: 'Hydro-Jetting',
      description: 'Industrial-strength drain clearing using high-pressure water streams to clear any block.',
      icon: <Droplets className="w-6 h-6 text-[#3ecf8e]" />,
      features: ['Complete Clearing', 'Eco-friendly', 'Long Lasting'],
      imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=75'
    },
    {
      id: 'heat',
      title: 'Smart Water Heaters',
      description: 'Installation and repair of next-gen tankless systems with remote temperature control.',
      icon: <Flame className="w-6 h-6 text-[#3ecf8e]" />,
      features: ['WiFi Integration', 'Energy Efficient', 'Instant Hot Water'],
      imageUrl: 'https://images.unsplash.com/photo-1606340671662-27ee685dd111?w=800&auto=format&fit=crop&q=75'
    },
    {
      id: 'emergency',
      title: '24/7 Emergency',
      description: 'When it overflows, we dispatch. Real-time fleet tracking and under 60-min arrivals.',
      icon: <Clock className="w-6 h-6 text-[#3ecf8e]" />,
      features: ['Live Tracking', 'Expert Plumbers', 'Flat Rates'],
      imageUrl: 'https://images.unsplash.com/photo-1631053745666-5f3d88db46cb?w=800&auto=format&fit=crop&q=75'
    },
    {
      id: 'commercial',
      title: 'Commercial Scale',
      description: 'Infrastructure management for multi-unit buildings and complex industrial sites.',
      icon: <Wrench className="w-6 h-6 text-[#3ecf8e]" />,
      features: ['Project Management', 'Compliance', 'High Capacity'],
      imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=75'
    },
    {
      id: 'repair',
      title: 'Standard Repair',
      description: 'Faucets, toilets, and luxury bathtub fittings. Quick, reliable, and guaranteed for 5 years.',
      icon: <Hammer className="w-6 h-6 text-[#3ecf8e]" />,
      features: ['OEM Parts', 'Certified Staff', 'Clean Finish'],
      imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&auto=format&fit=crop&q=75'
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 grid-auto-rows-auto gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.03] hover:border-white/10 transition-all card-gradient overflow-hidden grid grid-cols-1 md:grid-cols-2"
            >
              {/* Left Content Half */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 border border-white/10 group-hover:border-[#3ecf8e]/50 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-8 leading-relaxed text-lg max-w-md">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle2 className="w-4 h-4 text-[#3ecf8e]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Image Half */}
              <div className="relative min-h-[300px] h-full overflow-hidden">
                <img 
                  src={service.imageUrl} 
                  alt={service.title} 
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 to-transparent md:block hidden" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => (
  <section id="process" className="py-24 bg-black overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="text-4xl font-bold text-white tracking-tight">
            24/7 Emergency Booking <br />
            <span className="text-gradient">automated instant reply</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Our intelligent system processes your request instantly. We prioritize speed and precision for all your home infrastructure needs.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 text-white font-bold">1</div>
              <div>
                <h4 className="text-white font-bold mb-1 text-base">Instant Diagnosis</h4>
                <p className="text-sm text-gray-500">Describe your issue or upload a photo via our portal.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 text-white font-bold">2</div>
              <div>
                <h4 className="text-white font-bold mb-1 text-base">Automated Dispatch</h4>
                <p className="text-sm text-gray-500">Our nearest certified technician is assigned automatically.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shrink-0 text-white font-bold">3</div>
              <div>
                <h4 className="text-white font-bold mb-1 text-base">Guaranteed Resolve</h4>
                <p className="text-sm text-gray-500">Fixed first time or the follow-up visit is free.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 w-full">
          <div className="relative p-1 rounded-2xl bg-gradient-to-br from-[#3ecf8e]/20 to-transparent overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1641386337567-c824f91bea87?w=800&auto=format&fit=crop&q=75" 
              alt="Calendar" 
              loading="lazy"
              decoding="async"
              className="w-full h-[400px] object-cover rounded-xl grayscale-[30%] hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6">
               <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#3ecf8e]/20 border border-[#3ecf8e]/40 backdrop-blur-sm">
                  <Droplets className="w-3 h-3 text-[#3ecf8e]" />
                  <span className="text-[10px] font-bold text-[#3ecf8e] uppercase tracking-widest">Book Today</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SocialTrust = () => {
  const reviews: Testimonial[] = [
    {
      id: 'r1',
      name: 'Michael Chen',
      handle: '@m_chen_homes',
      content: "Found a major leak at 3 AM. AquaPro Elite arrived in 20 minutes. Absolutely lifesaving technology and speed.",
      avatar: 'https://picsum.photos/seed/m1/100/100'
    },
    {
      id: 'r2',
      name: 'Sarah Jenkins',
      handle: '@sarah_j',
      content: "The hydro-jetting service cleared our 20-year blockage instantly. Booking was smoother than Uber.",
      avatar: 'https://picsum.photos/seed/s2/100/100'
    },
    {
      id: 'r3',
      name: 'David Wilson',
      handle: '@dw_contracting',
      content: "As a property manager, I need reliability. These guys are the Supabase of plumbing—scalable and always working.",
      avatar: 'https://picsum.photos/seed/d3/100/100'
    },
    {
      id: 'r4',
      name: 'Jessica Lee',
      handle: '@jlee_designs',
      content: "Love the smart home integration. I can see my water usage and shut off the valve from my phone. Incredible!",
      avatar: 'https://picsum.photos/seed/j4/100/100'
    }
  ];

  return (
    <div className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3ecf8e]/20 bg-[#3ecf8e]/5 text-[10px] font-bold text-[#3ecf8e] tracking-widest uppercase mb-4">
            5 STAR RATING
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            What Our Clients <span className="text-[#3ecf8e]">are Saying</span>
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 lg:gap-8 items-stretch">
          {reviews.map((review, idx) => (
            <div 
              key={review.id}
              className={`
                group relative bg-white/[0.03] border border-white/10 p-6 rounded-2xl backdrop-blur-sm 
                hover:bg-white/[0.05] hover:border-[#3ecf8e]/30 transition-all duration-500 hover:-translate-y-2
                cursor-default shadow-xl hover:shadow-[#3ecf8e]/5 hover:z-20
                flex flex-col h-full
              `}
              style={{ zIndex: idx }}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#3ecf8e] fill-[#3ecf8e]" />
                ))}
              </div>
              
              <p className="text-gray-300 text-sm leading-relaxed mb-8 italic flex-grow">
                "{review.content}"
              </p>

              <div className="flex items-center gap-3 mt-auto border-t border-white/5 pt-6">
                <div className="relative">
                  <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full border border-white/10 object-cover" loading="lazy" />
                  <div className="absolute -bottom-1 -right-1 bg-[#3ecf8e] rounded-full p-0.5 border border-black">
                    <CheckCircle2 className="w-3 h-3 text-black" />
                  </div>
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold leading-none mb-1">{review.name}</h4>
                  <span className="text-gray-500 text-xs">{review.handle}</span>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-[#3ecf8e]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
            </div>
          ))}
        </div>

        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-[#3ecf8e]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#3ecf8e]/5 rounded-full blur-[120px] pointer-events-none" />
      </div>
    </div>
  );
};

const MapSection = () => (
  <div className="py-24 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
    <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(#3ecf8e_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
    </div>

    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Working Google Map Embed */}
        <div className="lg:col-span-7 h-[500px] relative rounded-3xl overflow-hidden border border-white/10 bg-[#121212] group shadow-2xl">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.50764020443904!3d37.75781499660975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1711200000000!5m2!1sen!2sus" 
            className="w-full h-full border-0 grayscale-[0.8] invert-[0.9] contrast-[1.2] hue-rotate-[145deg] opacity-70 group-hover:opacity-100 group-hover:grayscale-[0.3] group-hover:invert-[0] group-hover:hue-rotate-[0deg] transition-all duration-1000"
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Service Area Map"
          ></iframe>
          
          <div className="absolute inset-0 pointer-events-none border-[12px] border-black/20 rounded-3xl"></div>
          
          <div className="absolute bottom-6 left-6 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 flex items-center gap-3">
            <div className="p-2 bg-[#3ecf8e]/20 rounded-lg">
              <Navigation className="w-4 h-4 text-[#3ecf8e]" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-xs">Live Dispatch Network</span>
              <span className="text-[10px] text-gray-500 font-mono">Zoom to see active units in your area</span>
            </div>
          </div>
        </div>

        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#3ecf8e]/20 bg-[#3ecf8e]/5 text-[10px] font-bold text-[#3ecf8e] tracking-widest uppercase mb-4">
              Live Network
            </div>
            <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">
              Real-time <span className="text-[#3ecf8e]">Coverage</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Interactive dispatch tracking ensures our mobile units are always positioned to reach your home in record time. Select your zone to see local availability.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#3ecf8e]/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 shrink-0 group-hover:bg-[#3ecf8e]/10 transition-colors">
                <MapPin className="w-6 h-6 text-[#3ecf8e]" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">Central Hub</h4>
                <p className="text-sm text-gray-500 leading-relaxed">
                  128 Plumbing Way, District 7<br />
                  Metro Area, CA 94103
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-[#3ecf8e]/30 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 shrink-0 group-hover:bg-[#3ecf8e]/10 transition-colors">
                <Clock className="w-6 h-6 text-[#3ecf8e]" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-1">Response Time</h4>
                <div className="flex items-center gap-2 text-[#3ecf8e] font-bold">
                  <Zap className="w-4 h-4" />
                  <span>&lt; 60 Minutes Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const CTA = () => (
  <div className="py-24 bg-black border-t border-white/5">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
        Ready to scale your <br />
        <span className="text-[#3ecf8e]">home infrastructure?</span>
      </h2>
      
      <div className="bg-white/[0.02] border border-white/10 p-8 rounded-2xl shadow-2xl text-left">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Full Name</label>
            <input type="text" placeholder="John Doe" className="w-full bg-black border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-[#3ecf8e] transition-colors" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Address</label>
            <input type="email" placeholder="john@example.com" className="w-full bg-black border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-[#3ecf8e] transition-colors" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Service Type</label>
            <select className="w-full bg-black border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-[#3ecf8e] transition-colors appearance-none">
              <option>Emergency Repair</option>
              <option>Leak Detection</option>
              <option>Water Heater Maintenance</option>
              <option>Commercial Consultation</option>
            </select>
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">How can we help?</label>
            <textarea rows={4} placeholder="Describe your plumbing needs..." className="w-full bg-black border border-white/10 rounded-md p-3 text-white focus:outline-none focus:border-[#3ecf8e] transition-colors"></textarea>
          </div>
          <div className="md:col-span-2 pt-4">
            <button className="w-full py-4 bg-[#3ecf8e] hover:bg-[#34b27b] text-black font-bold rounded-md text-lg shadow-lg glow-green transition-all">
              Book Your Consultation
            </button>
            <p className="text-center text-gray-500 text-xs mt-4">
              We protect your data. No spam. Instant 24/7 callbacks.
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5 bg-black">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-[#3ecf8e] rounded flex items-center justify-center">
              <Droplets className="text-black w-4 h-4" />
            </div>
            <span className="text-white font-bold text-lg tracking-tight">AquaPro<span className="text-[#3ecf8e]">Elite</span></span>
          </div>
          <p className="text-sm text-gray-500 mb-6">Building the world's most trusted water infrastructure service.</p>
          <div className="flex flex-wrap gap-4">
            <a href="https://facebook.com" aria-label="Facebook" className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#3ecf8e]/50 cursor-pointer transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://x.com" aria-label="X (Twitter)" className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#3ecf8e]/50 cursor-pointer transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="mailto:support@aquapro.elite" aria-label="Email" className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#3ecf8e]/50 cursor-pointer transition-colors">
              <Mail className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" aria-label="Instagram" className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#3ecf8e]/50 cursor-pointer transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://tiktok.com" aria-label="TikTok" className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#3ecf8e]/50 cursor-pointer transition-colors">
              <Music2 className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-widest">Services</h4>
          <ul className="text-sm space-y-2 text-gray-500">
            <li className="hover:text-white cursor-pointer transition-colors">Emergency Repair</li>
            <li className="hover:text-white cursor-pointer transition-colors">Leak Detection</li>
            <li className="hover:text-white cursor-pointer transition-colors">Drain Cleaning</li>
            <li className="hover:text-white cursor-pointer transition-colors">Water Heaters</li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-widest">Resources</h4>
          <ul className="text-sm space-y-2 text-gray-500">
            <li className="hover:text-white cursor-pointer transition-colors">Maintenance Blog</li>
            <li className="hover:text-white cursor-pointer transition-colors">Pricing Guide</li>
            <li className="hover:text-white cursor-pointer transition-colors">Safety Tips</li>
            <li className="hover:text-white cursor-pointer transition-colors">FAQ</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-widest">Company</h4>
          <ul className="text-sm space-y-2 text-gray-500">
            <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
            <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
            <li className="hover:text-white cursor-pointer transition-colors">Service Areas</li>
            <li className="hover:text-white cursor-pointer transition-colors">Legal</li>
          </ul>
        </div>

        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Newsletter</h4>
          <div className="flex gap-2">
            <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-[#3ecf8e]" />
            <button className="bg-[#3ecf8e] text-black px-4 py-2 rounded text-sm font-bold">Join</button>
          </div>
        </div>
      </div>
      
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-xs text-gray-600">© 2024 AquaPro Elite Inc. Licensed & Bonded.</span>
        <div className="flex gap-8 text-xs text-gray-600">
          <span className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"><ShieldCheck className="w-3 h-3" /> SOC2 Type 2</span>
          <span className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"><ShieldCheck className="w-3 h-3" /> HIPAA Compliant</span>
          <span className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"><ShieldCheck className="w-3 h-3" /> PCI DSS</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-black selection:bg-[#3ecf8e] selection:text-black">
      <Navbar />
      <Hero />
      <Services />
      <Process />
      
      <LazySection id="reviews" minHeight="500px">
        <SocialTrust />
      </LazySection>
      
      <LazySection id="map" minHeight="600px">
        <MapSection />
      </LazySection>
      
      <LazySection id="contact" minHeight="600px">
        <CTA />
      </LazySection>
      
      <Footer />
    </div>
  );
}

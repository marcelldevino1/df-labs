import React, { useState, useEffect } from 'react';
import { ArrowDownRight, ArrowRight, Globe, Twitter, Linkedin, Instagram, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion } from 'framer-motion';
import './index.css';

const floatingElements = [
  { id: 1, content: "console.log('hi')", x: "-35vw", y: "-25vh", className: "text-3xl font-mono text-gray-300", opacity: 0.25, delay: 0 },
  { id: 2, content: "npm run dev", x: "-40vw", y: "-5vh", className: "text-2xl font-mono text-gray-300", opacity: 0.25, delay: 0.1 },
  { id: 3, content: "git push -f", x: "-25vw", y: "15vh", className: "text-xl font-mono text-gray-300", opacity: 0.25, delay: 0.2 },
  { id: 4, content: <span className="text-4xl text-white">404</span>, x: "-20vw", y: "25vh", className: "border border-white/10 p-5 rounded-lg backdrop-blur-sm", rotation: -12, opacity: 0.3, delay: 0.3 },
  { id: 5, content: <span className="text-2xl text-white">{"</>"}</span>, x: "30vw", y: "-20vh", className: "border border-white/10 p-3 rounded-lg backdrop-blur-sm shadow-xl text-white", rotation: 12, opacity: 0.4, delay: 0.4 },
  { id: 6, content: "() => undefined", x: "38vw", y: "0vh", className: "text-3xl font-mono text-gray-300", opacity: 0.25, delay: 0.5 },
  { id: 7, content: "NaN", x: "30vw", y: "20vh", className: "text-2xl font-mono text-gray-300", opacity: 0.25, delay: 0.6 },
  { id: 8, content: <><p className="border-b border-white/20 mb-1 pb-1 text-2xl font-mono">git add .</p><p className="text-center text-xl font-mono">git commit -m "update"</p></>, x: "42vw", y: "25vh", className: "border border-white/10 p-5 rounded-lg backdrop-blur-sm text-white", rotation: 6, opacity: 0.3, delay: 0.7 }
];

function App() {
  const [activePlan, setActivePlan] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: "OFFICIAL CLAN LANDING PAGE",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
      images: [
        "/portfolio-1-left.png",
        "/portfolio-1-center.png",
        "/portfolio-1-right.png"
      ]
    },
    {
      id: 2,
      title: "OFFICE ADMIN DASHBOARD",
      description: "A comprehensive analytics dashboard for modern teams. Built with React, Tailwind CSS, and Recharts to deliver lightning-fast insights and data visualization.",
      images: [
        "/portfolio-2-left.png",
        "/portfolio-2-center.png",
        "/portfolio-2-right.png"
      ]
    },
    {
      id: 3,
      title: "LUMINA APP",
      description: "Smart home iOS application to control lighting, temperature, and security camera systems. Features intuitive gestures and a premium dark mode UI.",
      images: [
        "/portfolio-3-left.png",
        "/portfolio-3-center.png",
        "/portfolio-3-right.png"
      ]
    }
  ];

  const nextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const plans = [
    {
      name: 'Silver',
      price: '$100',
      description: 'Essential landing page for new businesses.',
      features: [
        '1 Landing Page',
        'Standard UI/UX Design',
        'Mobile Responsive',
        'Basic SEO Setup',
        '3 Days Delivery'
      ]
    },
    {
      name: 'Gold',
      price: '$200',
      description: 'Perfect for growing brands needing more.',
      features: [
        'Up to 3 Pages',
        'Premium Custom Design',
        'Advanced SEO',
        'Speed Optimization',
        '5 Days Delivery'
      ]
    },
    {
      name: 'Diamond',
      price: '$400',
      description: 'The ultimate high-converting experience.',
      features: [
        'Up to 5 Pages',
        'High-End Animations',
        'Copywriting Included',
        'Priority Support',
        '7 Days Delivery'
      ]
    }
  ];

  const handleCardClick = (index) => {
    if (activePlan !== index) {
      setActivePlan(index);
    }
  };

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
      offset: 100,
    });

    if (isPaused) return;

    let interval;
    const startOrStopInterval = () => {
      clearInterval(interval);
      if (window.innerWidth >= 1024) {
        interval = setInterval(() => {
          setActivePlan((prev) => (prev + 1) % plans.length);
        }, 3000);
      } else {
        setActivePlan(1); // Set default to Gold on mobile
      }
    };

    startOrStopInterval();
    window.addEventListener('resize', startOrStopInterval);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', startOrStopInterval);
    };
  }, [isPaused, plans.length]);

  return (
    <div className="min-h-screen bg-df-black text-df-white selection:bg-df-light selection:text-df-black font-sans relative overflow-x-clip">
      
      <nav className="fixed w-full z-50 top-0 bg-df-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="DF Labs Logo" className="w-8 h-8 object-contain" />
            <div className="text-xl font-bold tracking-tight text-df-white">
              Labs Digital Frontier
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#about" className="hover:text-df-white transition-colors">About</a>
            <a href="#services" className="hover:text-df-white transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-df-white transition-colors">Portfolio</a>
            <a href="#team" className="hover:text-df-white transition-colors">Team</a>
          </div>

          <div className="flex items-center gap-6">
            <a href="#contact" className="hidden md:block text-sm font-medium text-gray-300 hover:text-df-white transition-colors">
              Contact us
            </a>
            <a href="#contact" className="bg-white/10 text-df-white px-5 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-all border border-white/10">
              Get started
            </a>
          </div>
        </div>
      </nav>

      <section id="hero" className="sticky top-0 left-0 w-full h-screen flex flex-col justify-center items-center overflow-hidden z-0 bg-[#06100a]">
        
        {/* Deep Green Glow Layers */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[80vw] h-[60vh] bg-df-light/20 rounded-[100%] blur-[120px] pointer-events-none mix-blend-screen opacity-80"></div>
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-[#1a3826] rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-50"></div>

        {/* Floating math/code symbols (Animated) */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
           <div className="absolute top-1/2 left-1/2 w-0 h-0">
             {floatingElements.map((el) => (
               <motion.div
                 key={el.id}
                 className="absolute flex items-center justify-center"
                 style={{ marginLeft: "-50%", marginTop: "-50%" }}
                 initial={{ x: "0vw", y: "0vh", scale: 0, opacity: 0 }}
                 animate={{ x: el.x, y: el.y, scale: 1, opacity: el.opacity }}
                 transition={{ type: "spring", stiffness: 40, damping: 15, delay: el.delay }}
               >
                 <motion.div
                   className={`whitespace-nowrap ${el.className}`}
                   initial={{ rotate: el.rotation || 0 }}
                   animate={{ 
                     y: ["-20px", "20px", "-20px"], 
                     rotate: el.rotation ? [el.rotation - 5, el.rotation + 5, el.rotation - 5] : [-3, 3, -3] 
                   }}
                   transition={{ 
                     duration: 8 + (el.id % 4), 
                     repeat: Infinity, 
                     ease: "easeInOut",
                   }}
                 >
                   {el.content}
                 </motion.div>
               </motion.div>
             ))}
           </div>
        </div>

        <div className="z-10 flex flex-col items-center text-center max-w-5xl mx-auto px-6 relative mt-16 pointer-events-auto">
          
          <div className="flex justify-center w-full mb-8 pt-10" data-aos="fade-up" data-aos-duration="1000">
  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#182a1f]/80 backdrop-blur-md border border-df-light/20 text-xs font-semibold text-gray-300 pr-1">
    Your Vision, Digital <span className="text-white flex items-center gap-1.5 ml-1 border border-df-light/40 bg-df-light/20 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider shadow-[0_0_15px_rgba(90,185,130,0.3)]"><CheckCircle2 className="w-3 h-3 text-df-light"/> Reality</span>
  </div>
</div>

<h1 className="text-5xl md:text-7xl lg:text-[85px] font-bold tracking-tight leading-[1.05] mb-10 text-white drop-shadow-[0_0_40px_rgba(90,185,130,0.25)] max-w-5xl mx-auto" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
  Your Digital Partner <br /> Built for success
</h1>

<div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-14 text-xs md:text-sm font-medium text-gray-400" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
  <span className="flex items-center gap-2 hover:text-white transition-colors"><CheckCircle2 className="w-4 h-4 text-df-light" /> Custom UI/UX Design</span>
  <span className="flex items-center gap-2 hover:text-white transition-colors"><CheckCircle2 className="w-4 h-4 text-df-light" /> Lightning Fast SEO</span>
  <span className="flex items-center gap-2 hover:text-white transition-colors"><CheckCircle2 className="w-4 h-4 text-df-light" /> Responsive & Mobile-First</span>
  <span className="flex items-center gap-2 hover:text-white transition-colors"><CheckCircle2 className="w-4 h-4 text-df-light" /> Scalable Tech Stack</span>
</div>

<div className="flex items-center justify-center gap-5" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
  <a href="#contact" className="group flex items-center gap-3 bg-white text-black pl-6 pr-2 py-2 rounded-full text-sm font-bold shadow-[0_0_30px_#5ab982] hover:shadow-[0_0_50px_#5ab982] transition-all duration-300 hover:scale-105 select-none">
    Start a project
    <div className="w-8 h-8 rounded-full bg-df-light flex items-center justify-center group-hover:bg-[#4ea671] transition-colors">
      <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-0.5 transition-transform" />
    </div>
  </a>
  <a href="#portfolio" className="flex items-center gap-2 bg-transparent text-gray-300 border border-white/20 px-8 py-3.5 rounded-full text-sm font-bold hover:bg-white/10 hover:text-white transition-all backdrop-blur-sm select-none">
    View Portfolio
  </a>
</div>

        </div>
        
        {/* Soft scroll indicator */}
      </section>

      <div className="relative z-10 w-full bg-[#0c0c0e] rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-t border-white/5 pb-20 mt-[-2rem]">

      {/* Seamless Transition Glow */}
      <div className="relative w-full h-32 -mt-16 pointer-events-none z-0">
        <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[800px] h-[200px] bg-df-light/10 blur-[120px] rounded-[100%] mix-blend-screen"></div>
      </div>

      <section id="about" className="py-24 px-6 relative z-10 bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-32">
            
            <div className="relative overflow-hidden bg-white/[0.02] border border-white/[0.05] rounded-3xl h-[340px] p-8 flex flex-col justify-end group hover:border-df-light/30 hover:shadow-[0_0_40px_rgba(90,185,130,0.1)] transition-all duration-500" data-aos="fade-up" data-aos-delay="100">
              <div className="absolute inset-0 bg-noise opacity-5 mix-blend-overlay"></div>
              <div className="absolute -top-10 -right-4 text-[220px] leading-none font-medium text-transparent bg-clip-text bg-gradient-to-b from-df-light/40 to-transparent pointer-events-none select-none group-hover:from-df-light/50 transition-colors duration-500">
                1
              </div>
              <div className="relative z-10">
                <p className="text-xs font-medium text-gray-400 mb-3 tracking-wider">Step-01</p>
                <h3 className="text-xl font-medium mb-3 text-white group-hover:text-df-light transition-colors">Born from the Real Struggle</h3>
                <p className="text-sm text-gray-400 leading-relaxed max-w-[90%]">
                  DF Labs wasn't born in a boardroom — it came from real-world frustration: too many tools, no alignment.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white/[0.02] border border-white/[0.05] rounded-3xl h-[340px] p-8 flex flex-col justify-end group hover:border-df-light/30 hover:shadow-[0_0_40px_rgba(90,185,130,0.1)] transition-all duration-500" data-aos="fade-up" data-aos-delay="300">
              <div className="absolute inset-0 bg-noise opacity-5 mix-blend-overlay"></div>
              <div className="absolute -top-10 -right-4 text-[220px] leading-none font-medium text-transparent bg-clip-text bg-gradient-to-b from-df-light/40 to-transparent pointer-events-none select-none group-hover:from-df-light/50 transition-colors duration-500">
                2
              </div>
              <div className="relative z-10">
                <p className="text-xs font-medium text-gray-400 mb-3 tracking-wider">Step-02</p>
                <h3 className="text-xl font-medium mb-3 text-white group-hover:text-df-light transition-colors">Experience Over Explanation</h3>
                <p className="text-sm text-gray-400 leading-relaxed max-w-[90%]">
                  We don't overpromise or overcomplicate. We let people feel the difference through clarity, honesty, and calm.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white/[0.02] border border-white/[0.05] rounded-3xl h-[340px] p-8 flex flex-col justify-end group hover:border-df-light/30 hover:shadow-[0_0_40px_rgba(90,185,130,0.1)] transition-all duration-500" data-aos="fade-up" data-aos-delay="500">
              <div className="absolute inset-0 bg-noise opacity-5 mix-blend-overlay"></div>
              <div className="absolute -top-10 -right-4 text-[220px] leading-none font-medium text-transparent bg-clip-text bg-gradient-to-b from-df-light/40 to-transparent pointer-events-none select-none group-hover:from-df-light/50 transition-colors duration-500">
                3
              </div>
              <div className="relative z-10">
                <p className="text-xs font-medium text-gray-400 mb-3 tracking-wider">Step-03</p>
                <h3 className="text-xl font-medium mb-3 text-white group-hover:text-df-light transition-colors">A Journey Brand</h3>
                <p className="text-sm text-gray-400 leading-relaxed max-w-[90%]">
                  We walk with you as a partner, not a vendor. Our impact lasts because we build trust, not transactions.
                </p>
              </div>
            </div>

          </div>

          <div className="flex flex-col items-center text-center relative" data-aos="zoom-y-out">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-df-light/5 rounded-[100%] blur-[100px] -z-10 pointer-events-none"></div>

            <div className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-gray-300 mb-8 tracking-widest uppercase" data-aos="fade-down" data-aos-delay="100">
              Our Vision
            </div>
            
            <h2 className="text-3xl md:text-5xl lg:text-5xl font-medium leading-tight mb-12 max-w-4xl text-gray-200" data-aos="fade-up" data-aos-delay="200">
              To empower businesses to achieve outcomes effortlessly, while making their journey toward success easier at every step.
            </h2>

            <div className="flex items-center -space-x-4 hover:space-x-1 transition-all duration-500 cursor-pointer pointer-events-auto" data-aos="fade-up" data-aos-delay="400">
              <div className="w-14 h-14 rounded-full border-2 border-[#121214] bg-gray-800 overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=11" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-[#121214] bg-gray-700 overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=12" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-[#121214] bg-[#121214] flex items-center justify-center text-df-light z-10 relative">
                <div className="absolute inset-0 bg-df-light/20 rounded-full animate-ping"></div>
                <Globe className="w-6 h-6" />
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-[#121214] bg-gray-600 overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=5" alt="Team" className="w-full h-full object-cover" />
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-[#121214] bg-gray-500 overflow-hidden">
                <img src="https://i.pravatar.cc/100?img=8" alt="Team" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Transition Glow */}
      <div className="relative w-full h-32 -mt-16 pointer-events-none z-0">
         <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#1a3826]/30 blur-[150px] rounded-[100%] mix-blend-screen"></div>
      </div>

      <section id="services" className="py-20 lg:py-32 px-4 md:px-6 relative z-10 bg-transparent min-h-screen flex items-center overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-df-light/10 rounded-full blur-[200px] pointer-events-none mix-blend-screen overflow-hidden"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#1a3826]/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen overflow-hidden"></div>

        <div className="max-w-[90rem] mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 relative z-10">
          
          <div className="w-full lg:w-5/12 flex flex-col justify-center text-center lg:text-left items-center lg:items-start pl-0 lg:pl-10" data-aos="fade-right">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md w-max mb-6 lg:mb-8 shadow-2xl mx-auto lg:mx-0">
               <div className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-df-light opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-df-light shadow-[0_0_10px_#5ab982]"></span>
               </div>
               <span className="text-xs font-bold tracking-[0.2em] text-gray-300 uppercase">Our Pricing</span>
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 lg:mb-6 tracking-tighter leading-[1.1] text-white">
              Plans Built for <br className="hidden sm:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-df-light to-[#237646]">Scale & Success.</span>
            </h2>
            
            <p className="text-gray-400 text-sm sm:text-lg md:text-xl leading-relaxed mb-8 lg:mb-12 max-w-md font-light">
              From your first step to full-scale expansion, our plans are designed to grow with you. Powerful features, transparent pricing, zero friction.
            </p>

            <a href="#contact" className="group flex items-center gap-4 lg:gap-6 bg-transparent text-white px-0 py-2 text-sm sm:text-base font-bold hover:text-df-light transition-all w-max mx-auto lg:mx-0">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-df-light/10 group-hover:border-df-light/40 group-hover:scale-110 transition-all duration-300">
                 <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform" />
              </div>
              <span className="uppercase tracking-widest text-xs sm:text-sm">Compare Features</span>
            </a>
          </div>

          <div 
            className="w-full lg:w-[55%] h-auto lg:h-[650px] relative mt-12 lg:mt-0 flex flex-col lg:block items-center justify-center lg:justify-end gap-6 sm:gap-8 lg:gap-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {plans.map((plan, index) => {
              let positionClasses = '';
              let isFront = index === activePlan;
              let isNext = index === (activePlan + 1) % plans.length;

              if (isFront) {
                positionClasses = 'z-30 lg:right-[15%] lg:top-1/2 lg:-translate-y-1/2 lg:scale-100 opacity-100 border-df-light/40 lg:shadow-[0_30px_100px_rgba(0,0,0,0.8),inset_0_0_40px_rgba(90,185,130,0.1)] bg-[#101012]/90 backdrop-blur-3xl';
              } else if (isNext) {
                positionClasses = 'z-20 lg:right-[-2%] lg:top-[20%] lg:-translate-y-1/2 lg:scale-[0.85] opacity-100 lg:opacity-50 lg:cursor-pointer border-white/10 hover:border-df-light/40 lg:hover:opacity-100 lg:blur-[2px] lg:hover:blur-none shadow-2xl bg-[#0a0a0c]/80 lg:hover:translate-x-[-20px]';
              } else {
                positionClasses = 'z-10 lg:right-[-2%] lg:top-[80%] lg:-translate-y-1/2 lg:scale-[0.85] opacity-100 lg:opacity-50 lg:cursor-pointer border-white/10 hover:border-df-light/40 lg:hover:opacity-100 lg:blur-[2px] lg:hover:blur-none shadow-2xl bg-[#0a0a0c]/80 lg:hover:translate-x-[-20px]';
              }

              return (
                <div 
                  key={plan.name}
                  onClick={() => {
                     if (window.innerWidth >= 1024) {
                        handleCardClick(index);
                     }
                  }}
                  className={`relative lg:absolute w-full max-w-sm sm:max-w-[400px] h-auto min-h-[480px] lg:h-[540px] rounded-[2rem] border transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col justify-between overflow-hidden ${positionClasses}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none"></div>
                  {isFront && (
                    <>
                      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-df-light/10 to-transparent pointer-events-none blur-3xl opacity-50"></div>
                      <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-df-light to-transparent opacity-50"></div>
                    </>
                  )}
                  <div className="absolute inset-0 bg-noise opacity-[0.02] mix-blend-overlay pointer-events-none"></div>
                  
                  <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase border ${isFront ? 'bg-df-light/10 border-df-light/30 text-df-light' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                        {plan.name}
                      </div>
                      {plan.name === 'Gold' && isFront && (
                        <span className="flex items-center gap-1.5 text-[8px] md:text-[10px] uppercase tracking-widest text-df-black font-bold bg-df-light px-3 py-1.5 rounded-full shadow-[0_0_15px_rgba(90,185,130,0.5)]">
                           <span className="w-1.5 h-1.5 rounded-full bg-df-black animate-pulse"></span>
                           Popular
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-1.5 mb-2 mt-2">
                       <span className={`text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter ${isFront ? 'text-white drop-shadow-lg' : 'text-gray-300'}`}>{plan.price}</span>
                       <span className={`font-medium text-xs md:text-sm ${isFront ? 'text-gray-400' : 'text-gray-600'}`}>/project</span>
                    </div>
                    <p className={`text-xs md:text-sm mb-6 md:mb-8 mt-2 border-b pb-6 md:pb-8 leading-relaxed ${isFront ? 'border-df-light/20 text-gray-300' : 'border-white/5 text-gray-500'}`}>
                       {plan.description}
                    </p>

                    <div className="flex flex-col gap-3 md:gap-4 flex-grow">
                       {plan.features.map((feat, i) => (
                         <div key={i} className="flex items-center gap-3 md:gap-4 group/item">
                           <div className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors ${isFront ? 'bg-df-light/10 border-df-light/50 text-df-light group-hover/item:bg-df-light group-hover/item:text-df-black' : 'bg-white/5 border-white/10 text-gray-600'}`}>
                             <CheckCircle2 className="w-3 h-3 md:w-3.5 md:h-3.5" />
                           </div>
                           <span className={`text-xs md:text-sm font-medium transition-colors ${isFront ? 'text-gray-200 group-hover/item:text-white' : 'text-gray-500'}`}>
                             {feat}
                           </span>
                         </div>
                       ))}
                    </div>
                  </div>

                  <div className="relative z-10 p-6 sm:p-8 lg:p-10 pt-0 mt-auto">
                    <button className={`w-full py-3 lg:py-4 rounded-xl font-bold tracking-wide transition-all duration-300 ${isFront ? 'bg-df-white text-df-black hover:bg-df-light hover:scale-[1.02] active:scale-95 shadow-[0_10px_40px_rgba(255,255,255,0.1)] hover:shadow-[0_10px_40px_rgba(90,185,130,0.3)]' : 'bg-transparent border border-white/10 text-white/40 hover:bg-white/5 hover:text-white/80'}`}>
                      {isFront ? 'Get Started' : 'Select Plan'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Seamless Transition Glow */}
      <div className="relative w-full h-32 -mt-16 pointer-events-none z-0">
         <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-df-light/15 blur-[120px] rounded-[100%] mix-blend-screen"></div>
      </div>

      <section id="portfolio" className="py-24 md:py-32 relative z-10 bg-transparent min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1a3826]/10 rounded-full blur-[200px] pointer-events-none"></div>
        <div className="max-w-[100rem] mx-auto w-full px-4 md:px-12 flex flex-col items-center relative z-10">
          
          {/* Vertical Text - Left */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-8 opacity-50 z-20">
            <a href="#" className="text-[10px] font-bold tracking-[0.2em] hover:text-white transition-colors rotate-180" style={{ writingMode: 'vertical-rl' }}>Linkedin</a>
            <a href="#" className="text-[10px] font-bold tracking-[0.2em] hover:text-white transition-colors rotate-180" style={{ writingMode: 'vertical-rl' }}>Twitter</a>
            <a href="#" className="text-[10px] font-bold tracking-[0.2em] hover:text-white transition-colors rotate-180" style={{ writingMode: 'vertical-rl' }}>Instagram</a>
          </div>

          {/* Pagination - Right */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 opacity-50 z-20">
            <span className="text-[10px] font-bold tracking-[0.2em] rotate-180 text-gray-400" style={{ writingMode: 'vertical-rl' }}>
              <span className="text-white">{String(activeProject + 1).padStart(2, '0')}</span> / {String(projects.length).padStart(2, '0')}
            </span>
          </div>

          <div className="w-full flex flex-col items-center">
            {/* Sliding Wrapper */}
            <div className="relative w-full overflow-hidden mb-8 lg:mb-12">
              <div 
                className="w-full flex transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] items-center"
                style={{ transform: `translateX(-${activeProject * 100}%)` }}
              >
                {projects.map((project, idx) => (
                  <div key={project.id} className="w-full flex-shrink-0 flex flex-col items-center">
                    
                    {/* Image Slider Gallery (for this project) */}
                    <div className="relative w-full max-w-7xl h-[280px] sm:h-[350px] md:h-[450px] lg:h-[550px] flex items-center justify-center mb-6 md:mb-10 lg:mb-14">
                      <div className="w-full h-full flex items-center justify-between relative px-0">
                        
                        {/* Left Image */}
                        <div className={`hidden md:block w-[50%] md:w-[45%] lg:w-[35%] aspect-video rounded-xl overflow-hidden absolute left-[-15%] md:left-[0%] lg:left-[5%] top-1/2 -translate-y-1/2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 blur-[2px] hover:blur-none shadow-2xl z-10 transition-all duration-1000 delay-100 ${activeProject === idx ? 'scale-90 translate-x-0' : 'scale-75 -translate-x-10 opacity-0'}`}>
                          <div className="absolute inset-0 bg-[#0A1A12]/40 z-10 pointer-events-none mix-blend-multiply"></div>
                          <img src={project.images[0]} alt="Project Left" className="w-full h-full object-cover bg-gray-900" />
                        </div>
                        
                        {/* Center Image */}
                        <div className={`w-[95%] sm:w-[85%] md:w-[65%] lg:w-[55%] max-w-[1000px] aspect-video rounded-xl md:rounded-2xl overflow-hidden absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] md:shadow-[0_30px_80px_rgba(0,0,0,0.9)] border border-white/5 bg-df-black transition-all duration-1000 ${activeProject === idx ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`}>
                          <img src={project.images[1]} alt="Project Center" className="w-full h-full object-cover opacity-90 transition-opacity duration-500 hover:opacity-100" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none opacity-40"></div>
                        </div>
                        
                        {/* Right Image */}
                        <div className={`hidden md:block w-[50%] md:w-[45%] lg:w-[35%] aspect-video rounded-xl overflow-hidden absolute right-[-15%] md:right-[0%] lg:right-[5%] top-1/2 -translate-y-1/2 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 blur-[2px] hover:blur-none shadow-2xl z-10 transition-all duration-1000 delay-100 ${activeProject === idx ? 'scale-90 translate-x-0' : 'scale-75 translate-x-10 opacity-0'}`}>
                          <div className="absolute inset-0 bg-[#0A1A12]/40 z-10 pointer-events-none mix-blend-multiply"></div>
                          <img src={project.images[2]} alt="Project Right" className="w-full h-full object-cover bg-gray-900" />
                        </div>

                      </div>
                    </div>

                    {/* Project Details */}
                    <div className={`flex flex-col items-center text-center max-w-4xl px-4 transition-all duration-1000 delay-200 z-20 ${activeProject === idx ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-[0.10em] sm:tracking-[0.15em] text-white mb-4 md:mb-6 uppercase drop-shadow-2xl">
                        {project.title}
                      </h2>
                      <p className="text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl px-2 sm:px-4 md:px-0 opacity-80 font-light">
                        {project.description}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Persistent Controls */}
            <div className="flex flex-row items-center justify-center gap-4 sm:gap-6 md:gap-10 mt-6 md:mt-2 z-20">
              <button onClick={prevProject} className="p-2.5 sm:p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/20 transition-all text-gray-300 hover:text-white hover:scale-110 shadow-lg group">
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              <a href="#" className="px-6 py-3 sm:px-10 sm:py-4 bg-[#1A1A1C] border border-white/10 text-[10px] sm:text-xs font-bold tracking-[0.1em] sm:tracking-[0.2em] text-gray-300 hover:bg-white hover:text-black transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] whitespace-nowrap">
                VIEW PROJECT
              </a>
              <button onClick={nextProject} className="p-2.5 sm:p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/20 transition-all text-gray-300 hover:text-white hover:scale-110 shadow-lg group">
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
          </div>
        </div>
      </section>

      {/* Seamless Transition Glow */}
      <div className="relative w-full h-32 -mt-16 pointer-events-none z-0">
         <div className="absolute right-[20%] top-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-[#1a3826]/20 blur-[150px] rounded-[100%] mix-blend-screen"></div>
      </div>

      <section id="contact" className="relative pt-32 flex flex-col justify-between min-h-screen flex flex-col items-center justify-center overflow-hidden bg-transparent z-10 pt-20">
        
        <div className="absolute inset-0 bg-noise opacity-[0.02] mix-blend-overlay z-0"></div>
        {/* Deep Green Glow Overlay instead of solid color/image */}
        <div className="absolute bottom-0 left-0 w-full h-[80%] bg-gradient-to-t from-[#0a150e] via-[#0a150e]/50 to-transparent z-0 pointer-events-none"></div>

        <div className="relative z-20 w-full max-w-4xl mx-auto px-6 text-center mt-[-5vh]">
          <div className="inline-flex justify-center items-center w-full mb-8" data-aos="fade-down">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-df-light/30 bg-df-light/10 text-xs font-bold text-df-light uppercase tracking-widest backdrop-blur-sm">
               <span className="w-2 h-2 rounded-full bg-df-light animate-pulse"></span>
               Coming Soon / Let's Collaborate
             </div>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white leading-tight" data-aos="fade-up" data-aos-delay="200">
            Sign Up To Our Email List To Get <br /> Notified When We <span className="text-df-light">Launch.</span>
          </h2>
          <p className="text-gray-300 text-base md:text-lg mb-10 max-w-2xl mx-auto drop-shadow-md" data-aos="fade-up" data-aos-delay="400">
            We craft high-performing digital products that transform ideas into thriving businesses built for growth, differentiation, and lasting impact.
          </p>
          
          <form className="max-w-md mx-auto relative mb-12 w-full">
            <input 
              type="email" 
              placeholder="Enter your email address..." 
              className="w-full bg-white text-df-black rounded-full px-6 py-4 pr-32 focus:outline-none focus:ring-4 focus:ring-df-light/30 transition-all font-medium shadow-lg"
            />
            <button 
              type="button" 
              className="absolute right-1 top-1 bottom-1 bg-[#0A1A12] hover:bg-df-dark text-white px-8 rounded-full font-medium transition-colors"
            >
              Submit
            </button>
          </form>

          <div className="flex items-center justify-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 transition-all bg-white/5 backdrop-blur-sm">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 transition-all bg-white/5 backdrop-blur-sm">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 transition-all bg-white/5 backdrop-blur-sm">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full z-30 flex flex-col md:flex-row items-center justify-between px-8 py-6 text-xs text-white/50 bg-gradient-to-t from-[#0A1A12] to-transparent">
          <p>Copyright &copy; {new Date().getFullYear()} DF Labs.</p>
          <p>Design by <span className="font-bold text-white/80">DF</span></p>
        </div>
      </section>
      
      </div> {/* End relative z-10 w-full bg-[#0c0c0e] wrapper */}

    </div>
  );
}

export default App;
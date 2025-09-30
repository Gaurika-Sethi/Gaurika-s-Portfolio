import React, { useEffect, useRef, useState } from 'react';


const StatCard = ({ value, title, description, isImage = false }) => (
  <div className="bg-[#7D5FE1]/10 backdrop-blur-sm p-4 pb-12 pl-6 rounded-2xl text-left flex flex-col items-start justify-start h-[350px] hover:scale-105 hover:bg-[#7D5FE1]/15 transition-all duration-300">
    {isImage ? (
      <img
        src={value} 
        alt={title} 
        className="h-20 w-auto mb-6 mt-8" 
      />
    ) : (
      <h2 className="text-[90px] font-bold text-[#CFB1F3] mb-2 font-['Open Sans']">{value}</h2>
    )}
    <h3 className="text-[30px] font-semibold text-white mt-4 font-['Geometric Sans Serif']">{title}</h3>
    <p className="text-[#B3B2B2] text-[13px] font-gg mt-2 text-sm font-['Inter']">{description}</p>
  </div>
);

// Main Section Component
const Approach = () => {
  const sectionRef = useRef(null);
  const [showHeading, setShowHeading] = useState(false);
  const [shownCards, setShownCards] = useState(0); // 0..4 left-to-right sequence

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onIntersect = (entries, obs) => {
      const entry = entries[0];
      if (!entry.isIntersecting) return;

      if (prefersReduced) {
        setShowHeading(true);
        setShownCards(4);
        obs.disconnect();
        return;
      }

      setShowHeading(true);
      // Reveal cards 0..3 with short gaps
      const delays = [250, 500, 750, 1000];
      delays.forEach((delay, index) => {
        setTimeout(() => setShownCards((prev) => Math.max(prev, index + 1)), delay);
      });
      obs.disconnect();
    };

    const observer = new IntersectionObserver(onIntersect, { root: null, threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  const stats = [
    {
      value: "10+",
      title: "Projects Built",
      description: "From interactive UIs to backend-powered apps",
    },
    {
      value: "15+",
      title: "Technologies Explored",
      description: "Across AI, Design and Full Stack Development",
    },
    {
      value: "3+",
      title: "Years of Programming",
      description: "Continuous learning and building",
    },
    {

      value: "infinity.png",
      title: "Passion for Learning",
      description: "Forever curious, forever building, forever growing",
      isImage: true,
    },
  ];

  return (
      <div id="approach" ref={sectionRef} className="min-h-screen flex flex-col items-center justify-center p-8 md:p-16">
        {/* Main Quote */}
        <h1 className={`text-[35px] font-bold text-center text-white max-w-4xl mb-14 leading-tight font-['Open Sans'] transition-all duration-700 ease-out ${showHeading ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}` }>
          "It's not just about coding. It's about weaving creativity with logic and building experiences that spark curiosity and connection"
        </h1>

        {/* Stats Grid */}
        <div className="relative w-full max-w-7xl mb-20 h-[400px] flex justify-center [perspective:1000px]">
          {/* First card - normal position */}
          <div className="absolute top-0 left-[0%] w-1/5 transition-transform duration-700 ease-out" style={{ transform: shownCards >= 1 ? 'rotateY(0deg) translateY(0)' : 'rotateY(90deg) translateY(12px)', transformStyle: 'preserve-3d' }}>
            <StatCard
              value={stats[0].value}
              title={stats[0].title}
              description={stats[0].description}
              isImage={stats[0].isImage}
            />
          </div>
          
          {/* Second card - 5px down from first */}
          <div className="absolute top-[35px] left-[26.5%] w-1/5 transition-transform duration-700 ease-out" style={{ transform: shownCards >= 2 ? 'rotateY(0deg) translateY(0)' : 'rotateY(90deg) translateY(12px)', transformStyle: 'preserve-3d' }}>
            <StatCard
              value={stats[1].value}
              title={stats[1].title}
              description={stats[1].description}
              isImage={stats[1].isImage}
            />
          </div>
          
          {/* Third card - 5px down from second */}
          <div className="absolute top-[70px] left-[53.5%] w-1/5 transition-transform duration-700 ease-out" style={{ transform: shownCards >= 3 ? 'rotateY(0deg) translateY(0)' : 'rotateY(90deg) translateY(12px)', transformStyle: 'preserve-3d' }}>
            <StatCard
              value={stats[2].value}
              title={stats[2].title}
              description={stats[2].description}
              isImage={stats[2].isImage}
            />
          </div>
          
          {/* Fourth card - same level as second */}
          <div className="absolute top-[35px] right-[0%] w-1/5 transition-transform duration-700 ease-out" style={{ transform: shownCards >= 4 ? 'rotateY(0deg) translateY(0)' : 'rotateY(90deg) translateY(12px)', transformStyle: 'preserve-3d' }}>
            <StatCard
              value={stats[3].value}
              title={stats[3].title}
              description={stats[3].description}
              isImage={stats[3].isImage}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 text-white">
          <div className="h-[1px] w-24 bg-white"></div>
          <p className="whitespace-nowrap text-[15px] tracking-wider font-['Bai Jamjuree']">
            Driven by curiosity, defined by innovation
          </p>
          <div className="h-[1px] w-24 bg-white"></div>
        </div>
      </div>
  );
};

export default Approach;
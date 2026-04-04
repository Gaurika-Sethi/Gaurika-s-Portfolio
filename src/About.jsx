import { useEffect, useRef, useState } from 'react';

export default function About() {
  const sectionRef = useRef(null);
  const [showHeading, setShowHeading] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onIntersect = (entries, obs) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        if (prefersReduced) {
          setShowHeading(true);
          setShowDescription(true);
          setShowCards(true);
        } else {
          setShowHeading(true);
          setTimeout(() => setShowDescription(true), 280);
          setTimeout(() => setShowCards(true), 600);
        }
        obs.disconnect(); // run once
      }
    };

    const observer = new IntersectionObserver(onIntersect, {
      root: null,
      threshold: 0.15,
    });
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="w-full py-24 px-6 flex flex-col items-center">
      {/* Main Heading */}
      <h2 className={`text-5xl md:text-6xl font-bold bg-gradient-to-l from-[#FFFFFF] via-[#CFB1F3] to-[#9B5DE5] bg-clip-text text-transparent mb-6 text-center font-['Bai_Jamjuree'] transition-all duration-700 ease-out ${showHeading ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        About Me
      </h2>

      {/* Description */}
      <div className={`max-w-3xl text-center text-white/85 mb-14 font-['Bai_Jamjuree'] transition-all duration-700 ease-out space-y-5 ${showDescription ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>

      <p className="text-[20px] leading-relaxed">
        I am a developer working at the intersection of <span className="text-white font-semibold">full-stack engineering</span> and <span className="text-white font-semibold">intelligent systems</span>.
      </p>
    
      <p className="text-[19px] leading-relaxed">
        I build end-to-end applications using modern frontend and backend technologies, focusing on clean UI, efficient APIs, and scalable architectures.
      </p>
    
      <p className="text-[19px] leading-relaxed">
        Alongside this, my core work lies in <span className="text-white font-semibold">computer vision</span>, <span className="text-white font-semibold">state estimation</span>, and <span className="text-white font-semibold">probabilistic modeling</span> including motion tracking pipelines, Kalman filtering, and simulation-driven system analysis.
      </p>
    
      <p className="text-[19px] leading-relaxed">
        I am particularly interested in building systems where <span className="text-white font-semibold">software, data, and real-world behavior</span> come together from intelligent tracking to interactive applications.
      </p>
    
</div>

      {/* Cards Container */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full mx-auto transition-all duration-700 ease-out ${showCards ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        
        {/* Education Section */}
        <div className="flex flex-col">
          {/* Education Header */}
          <div className="flex items-center gap-1 mb-2">
            <img src="education.png" alt="education" className="w-12 h-12" />
            <h3 className="text-[25px] font-semibold bg-gradient-to-r from-[#B9D7FE] to-[#BBA0DB] bg-clip-text font-['geometric sans serif']">
              Education
            </h3>
          </div>

          {/* Education Card */}
          <div className="bg-[#323951] border border-[#656C81] backdrop-blur-xl rounded-xl p-6 shadow-lg hover:scale-105 hover:bg-[#3a4259] transition-all duration-300">
            <h4 className="text-[20px] text-white font-semibold mb-2 font-['geometric sans serif']">
              Bachelor of Technology in Automation and Robotics
            </h4>
            
            <p className="text-[17px] bg-gradient-to-r from-[#9FC8E2] via-[#BDD2EE] to-[#9FC8E2] bg-clip-text text-transparent mt-6 mb-4 font-['geometric sans serif']">
              Guru Gobind Singh Indraprastha University
            </p>

            {/* Education Details */}
            <div className="mt-10 flex flex-row gap-4 text-gray-400 items-center justify-start font-['Inter']">
              <div className="flex items-center justify-center gap-1">
                <img src="callender.png" alt="calendar" className="w-4 h-4 mb-1" />
                <span className="text-[15px]">Aug 2024 - May 2028</span>
              </div>
              <div className="flex items-center gap-1">
                <img src="location.png" alt="location" className="w-4 h-4 mb-1" />
                <span className="text-[15px]">New Delhi, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Resume Section */}
        <div className="flex flex-col">
          {/* Resume Header */}
          <div className="flex items-center gap-2 mb-2 mt-1">
            <div className="w-10 h-10 px-2 py-1 rounded-lg bg-gradient-to-r from-[#00FFFF] to-[#0021F8] text-white border-[#AEACAC] border-2 text-[20px] font-bold flex items-center justify-center">
              CV
            </div>
            <h3 className="text-[25px] font-semibold bg-gradient-to-r from-[#B9D7FE] to-[#BBA0DB] bg-clip-text font-['geometric sans serif']">
              Resume
            </h3>
          </div>

          {/* Resume Card */}
          <div className="bg-[#323951] border border-[#656C81] backdrop-blur-xl rounded-xl p-6 shadow-lg mt-1 hover:scale-105 hover:bg-[#3a4259] transition-all duration-300">
            {/* File Icon and Content Side by Side */}
            <div className="flex items-start gap-4">
              {/* File Icon */}
              <div className="mt-1 bg-gradient-to-tr from-[#573B71] to-[#2F385E] border-[#D0B2F9] border p-3 rounded-xl flex items-center justify-center flex-shrink-0">
                <img src="file.png" alt="file icon" className="w-8 h-10" />
              </div>

              {/* Resume Content */}
              <div className="flex-1">
                <h4 className="text-[20px] text-white font-semibold mb-2 font-['geometric sans serif']">
                  Resume / CV
                </h4>
                
                <p className="text-[17px] bg-gradient-to-r from-[#9FC8E2] via-[#BDD2EE] to-[#9FC8E2] bg-clip-text text-transparent mt-3 mb-3 font-['geometric sans serif']">
                  Download my professional resume
                </p>

                {/* Action Buttons */}
                <div className="flex items-center gap-20 mt-7">
                  <a
                    href="/Resume.pdf"
                    download="Gaurika_Sethi_Resume.pdf"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 w-80 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_15px_rgba(139,92,246,0.6)] hover:shadow-[0_0_25px_rgba(139,92,246,0.9)] transition-all duration-300 hover:scale-105"
                  >
                    <img src="download.png" alt="download" className="w-6 h-6" />
                    <span className="text-white font-semibold font-['Montserrat']">
                      Download Resume
                    </span>
                  </a>
                  
                  <a
                    href="/Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                  >
                    <img src="eye.png" alt="view" className="w-8 h-8" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
// SkillsSection.js

import React, { useEffect, useRef, useState } from 'react';

const Skills = () => {
  const firstRowSkills = [
    'Next.js',
    'React.js',
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'Figma',
    'Tailwind CSS',
    'NumPy',
    'Matplotlib',
    'Docker'
  ];
  const secondRowSkills = [
    'MangoDB',
    'MySQL',
    'Git',
    'GitHub',
    'Python',
    'C++',
    'AI Integration',
    'Node.js',
    'Pandas',
    'Sklearn',
    'CLI Tooling',
  ];

  const firstRowBoxClass = 'bg-[#444B61]/[0.5] border border-[#2A3042] rounded-full shadow-[0_4px_8px_rgba(22,23,48,0.4)] flex items-center justify-center p-4 hover:bg-[#444B61]/[0.7] hover:border-[#3A4151] hover:shadow-[0_6px_12px_rgba(22,23,48,0.6)] transition-all duration-300 ease-in-out cursor-pointer';
  const secondRowBoxClass = 'bg-[#B4A0F6]/[0.13] border border-[#2B2251] rounded-full shadow-[0_4px_8px_rgba(23,17,49,0.4)] flex items-center justify-center p-4 hover:bg-[#B4A0F6]/[0.25] hover:border-[#3B2B61] hover:shadow-[0_6px_12px_rgba(23,17,49,0.6)] transition-all duration-300 ease-in-out cursor-pointer';

  const sectionRef = useRef(null);
  const [showHeading, setShowHeading] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onIntersect = (entries, obs) => {
      const entry = entries[0];
      if (!entry.isIntersecting) return;
      setShowHeading(true);
      obs.disconnect();
    };

    if (prefersReduced) {
      setShowHeading(true);
      return;
    }

    const observer = new IntersectionObserver(onIntersect, { root: null, threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (

    <div id="skills" ref={sectionRef} className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      {/* Title Section */}
      <h1 className={`sm:text-5xl mb-32 text-center transition-all duration-700 ease-out ${showHeading ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <span className="text-5xl md:text-6xl font-bold bg-gradient-to-l from-[#FFFFFF] via-[#CFB1F3] to-[#9B5DE5] bg-clip-text text-transparent mb-6 text-center font-['Bai_Jamjuree']">Skills &</span>
        <br />
        <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#FFFFFF] via-[#CFB1F3] to-[#9B5DE5] bg-clip-text text-transparent mb-6 text-center font-['Bai_Jamjuree']">Technologies</span>
      </h1>

      {/* Skills Boxes Container */}
      <div className="w-full mx-auto">
        {/* First Row of Boxes - Moving Right */}
        <div className="flex space-x-6 mb-16 overflow-hidden">
          <div 
            className="flex space-x-6"
            style={{
              animation: 'slideRight 20s linear infinite'
            }}
          >
            {/* First set of boxes */}
            {firstRowSkills.map((skill, index) => (
              <div
                key={`row1-${index}`}
                className={`${firstRowBoxClass} w-40 h-14 flex-shrink-0`}
              >
                <span className={`text-white font-['Alexandria'] font-medium tracking-wide ${skill === 'AI Integration' ? 'text-[16px]' : 'text-[20px]'}`}>{skill}</span>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {firstRowSkills.map((skill, index) => (
              <div
                key={`row1-dup-${index}`}
                className={`${firstRowBoxClass} w-40 h-14 flex-shrink-0`}
              >
                <span className={`text-white font-['Alexandria'] font-medium tracking-wide ${skill === 'AI Integration' ? 'text-[16px]' : 'text-[20px]'}`}>{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Second Row of Boxes - Moving Left */}
        <div className="flex space-x-6 overflow-hidden">
          <div 
            className="flex space-x-6"
            style={{
              animation: 'slideLeft 20s linear infinite'
            }}
          >
            {/* First set of boxes */}
            {secondRowSkills.map((skill, index) => (
              <div
                key={`row2-${index}`}
                className={`${secondRowBoxClass} w-40 h-14 flex-shrink-0`}
              >
                <span className={`text-white font-['Alexandria'] font-medium tracking-wide ${skill === 'AI Integration' ? 'text-[16px]' : 'text-[20px]'}`}>{skill}</span>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {secondRowSkills.map((skill, index) => (
              <div
                key={`row2-dup-${index}`}
                className={`${secondRowBoxClass} w-40 h-14 flex-shrink-0`}
              >
                <span className={`text-white font-['Alexandria'] font-medium tracking-wide ${skill === 'AI Integration' ? 'text-[16px]' : 'text-[20px]'}`}>{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
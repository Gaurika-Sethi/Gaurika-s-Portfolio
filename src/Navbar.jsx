
import { useEffect, useState } from 'react';

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let prev = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      if (current <= 10) {
        setIsVisible(true);
      } else if (current > prev) {
        setIsVisible(false);
      } else if (current < prev) {
        setIsVisible(true);
      }
      prev = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Always-visible top line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#a498ac] to-[#504163] opacity-80 z-[9999] pointer-events-none" />

      {/* Navbar */}
      <div className={`w-[350px] h-[70px] fixed top-8 left-1/2 -translate-x-1/2 
                    bg-linear-to-r from-[#a498ac] to-[#504163]  backdrop-blur-md border-white border-2 rounded-[35px] shadow-lg flex items-center justify-between gap-4 pl-4 pr-4 z-50 transition-transform duration-300 ease-out ${isVisible ? 'translate-y-0 pointer-events-auto' : '-translate-y-24 pointer-events-none'}`} style={{ willChange: 'transform' }}>
        {/* Home */}
          <img src="home.png" alt="home" className="w-6 h-6 animate-evolveDot" style={{ animationDelay: '0ms' }} />

        {/* Profile */}
          <img src="about.png" alt="profile" className="w-6 h-6 animate-evolveDot" style={{ animationDelay: '120ms' }} />

        {/* Briefcase */}
          <img src="approach.png" alt="briefcase" className="w-6 h-6 animate-evolveDot" style={{ animationDelay: '240ms' }} />

        {/* Code */}
          <img src="skills.png" alt="code" className="w-6 h-6 animate-evolveDot" style={{ animationDelay: '360ms' }} />


        {/* Trophy */}
          <img src="projects.png" alt="trophy" className="w-6 h-6 animate-evolveDot" style={{ animationDelay: '480ms' }} />

        {/* Mail */}
          <img src="connect.png" alt="mail" className="w-6 h-6 animate-evolveDot" style={{ animationDelay: '600ms' }} />
      </div>
    </>
  );
};

export default Navbar;

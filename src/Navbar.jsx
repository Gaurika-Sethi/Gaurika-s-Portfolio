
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

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Always-visible top line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#a498ac] to-[#504163] opacity-80 z-[9999] pointer-events-none" />

      {/* Navbar */}
      <div className={`w-[350px] h-[70px] fixed top-8 left-1/2 -translate-x-1/2 
                    bg-linear-to-r from-[#a498ac] to-[#504163]  backdrop-blur-md border-white border-2 rounded-[35px] shadow-lg flex items-center justify-between gap-4 pl-4 pr-4 z-50 transition-transform duration-300 ease-out ${isVisible ? 'translate-y-0 pointer-events-auto' : '-translate-y-24 pointer-events-none'}`} style={{ willChange: 'transform' }}>
        {[
          { id: 'hero', src: 'home.png', alt: 'home', delay: 0 },
          { id: 'about', src: 'about.png', alt: 'about', delay: 120 },
          { id: 'projects', src: 'projects.png', alt: 'projects', delay: 240 },
          { id: 'approach', src: 'approach.png', alt: 'approach', delay: 360 },
          { id: 'skills', src: 'skills.png', alt: 'skills', delay: 480 },
          { id: 'contact', src: 'connect.png', alt: 'contact', delay: 600 },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            aria-label={item.alt}
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 ease-out hover:ring-2 hover:ring-white/80`}
          >
            <img src={item.src} alt={item.alt} className="w-6 h-6 animate-evolveDot" style={{ animationDelay: `${item.delay}ms` }} />
          </button>
        ))}
      </div>
    </>
  );
};

export default Navbar;

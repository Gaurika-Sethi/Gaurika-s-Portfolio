import React, { useEffect, useRef, useState } from 'react';

// Helper component for the contact info cards on the left
const ContactInfoCard = ({ iconUrl, title, text }) => (
  <div className="bg-white/5 p-4 rounded-xl flex items-center gap-4 border border-transparent hover:border-purple-500 transition-colors">
    <img src={iconUrl} alt={`${title} icon`} className="w-8 h-8" />
    <div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  </div>
);

// Helper component for the social media links
const SocialLink = ({ iconUrl, href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="bg-white/5 p-3 rounded-xl border border-transparent hover:border-purple-500 transition-colors"
  >
    <img src={iconUrl} alt={`${label} icon`} className="w-8 h-8" />
  </a>
);


// Main Contact Section Component
const Contact = () => {
  // State to manage form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  // Handle submission via fetch to avoid redirect
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const endpoint = form.getAttribute('action') || 'https://formspree.io/f/xrbyqjod';
    const formData = new FormData(form);
    setSubmitStatus('submitting');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
  };
  
  const contactDetails = [
    {
      iconUrl: "https://api.iconify.design/ph:envelope-simple-bold.svg?color=%239ca3af",
      title: "Email",
      text: "gaurikasehti88@gmail.com"
    },
    {
      iconUrl: "https://api.iconify.design/ph:phone-bold.svg?color=%239ca3af",
      title: "Phone",
      text: "+91 9211559632"
    },
    {
      iconUrl: "https://api.iconify.design/ph:map-pin-bold.svg?color=%239ca3af",
      title: "Location",
      text: "New Delhi, India"
    }
  ];

  const sectionRef = useRef(null);
  const [showHeading, setShowHeading] = useState(false);
  const [showLeftCol, setShowLeftCol] = useState(false);
  const [showRightCol, setShowRightCol] = useState(false);
  const [showSocials, setShowSocials] = useState(false);
  const [bounceSocials, setBounceSocials] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onIntersect = (entries, obs) => {
      const entry = entries[0];
      if (!entry.isIntersecting) return;
      setShowHeading(true);
      // Sequence: left column, then right column, then social icons (faster)
      setTimeout(() => setShowLeftCol(true), 150);
      setTimeout(() => setShowRightCol(true), 260);
      setTimeout(() => {
        setShowSocials(true);
        // quick bounce up then settle
        setTimeout(() => {
          setBounceSocials(true);
          setTimeout(() => setBounceSocials(false), 160);
        }, 180);
      }, 420);
      obs.disconnect();
    };

    if (prefersReduced) {
      setShowHeading(true);
      setShowLeftCol(true);
      setShowRightCol(true);
      setShowSocials(true);
      return;
    }

    const observer = new IntersectionObserver(onIntersect, { root: null, threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="contact" ref={sectionRef} className="text-white py-24 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Main Heading */}
        <h1 className={`text-5xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-white via-[#CFB1F3] to-[#9B5DE5] transition-all duration-700 ease-out ${showHeading ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          Let's Connect
        </h1>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Contact Info & Socials */}
          <div className="flex flex-col gap-14">
            <div className={`transition-all duration-700 ease-out ${showLeftCol ? 'opacity-100 -translate-x-0' : 'opacity-0 -translate-x-8'}` }>
              <h2 className="text-[30px] font-bold mb-8">Get in Touch</h2>
              <div className="space-y-8">
                {contactDetails.map((detail, index) => (
                  <div key={index} className={`transition-all duration-700 ease-out ${showLeftCol ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`} style={{ transitionDelay: `${150 + index * 120}ms` }}>
                    <ContactInfoCard {...detail} />
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-[30px] font-bold mb-6">Follow me</h2>
              <div className={`flex gap-6 items-center`}>
                {/* GitHub pop from dot */}
                <div className={`transition-all duration-500 ease-out overflow-hidden flex items-center justify-center ${showSocials ? 'w-[60px] h-[60px] rounded-[15px] bg-white/10 border border-[#AEACAC]' : 'w-2 h-2 rounded-full bg-white border border-transparent'} ${bounceSocials ? '-translate-y-1 scale-[1.06]' : 'translate-y-0 scale-100'}`}>
                  <a href="https://github.com/Gaurika-Sethi" target="_blank" rel="noreferrer" className="w-full h-full flex items-center justify-center transition-transform duration-200 ease-out hover:scale-110">
                    <img
                      src="github.png"
                      alt="GitHub"
                      className={`p-2 transition-all duration-300 ease-out ${showSocials ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                      style={{ width: showSocials ? '60px' : '0px', height: showSocials ? '60px' : '0px' }}
                    />
                  </a>
                </div>
                {/* LinkedIn pop from dot */}
                <div className={`transition-all duration-500 ease-out overflow-hidden flex items-center justify-center ${showSocials ? 'w-[60px] h-[60px] rounded-[15px] bg-white/10 border border-[#AEACAC]' : 'w-2 h-2 rounded-full bg-white border border-transparent'} ${bounceSocials ? '-translate-y-1 scale-[1.06]' : 'translate-y-0 scale-100'}`} style={{ transitionDelay: showSocials ? '70ms' : '0ms' }}>
                  <a href="https://www.linkedin.com/in/gaurika-sethi-53043b321?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="w-full h-full flex items-center justify-center transition-transform duration-200 ease-out hover:scale-110">
                    <img
                      src="linkedin.png"
                      alt="LinkedIn"
                      className={`p-2 transition-all duration-300 ease-out ${showSocials ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
                      style={{ width: showSocials ? '60px' : '0px', height: showSocials ? '60px' : '0px' }}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className={`bg-white/5 p-8 rounded-2xl border border-white/10 transition-all duration-700 ease-out ${showRightCol ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <h2 className="text-[30px] font-bold mb-8 text-center">Send a Message</h2>
            <form action="https://formspree.io/f/xrbyqjod" method="POST" onSubmit={handleSubmit} className="space-y-8">
              <input type="hidden" name="_subject" value="New message from portfolio contact form" />
              <div>
                <label htmlFor="name" className="block text-[20px] font-medium mb-3">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[20px] font-medium mb-3">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
                />
              </div>
              <div className="relative">
                <label htmlFor="message" className="block text-[20px] font-medium mb-3">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or just say hello!"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow resize-none"
                ></textarea>
                <button 
                  type="submit"
                  aria-label="Send Message"
                  disabled={submitStatus === 'submitting'}
                  className="absolute bottom-4 right-4 bg-gradient-to-r from-[#006FFF] via-[#4D85D2] to-[#865AD2] hover:scale-110 hover:shadow-lg rounded-full p-3 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0b0915] focus:ring-blue-500 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <img 
                    src="https://api.iconify.design/ph:paper-plane-tilt-bold.svg?color=white" 
                    alt="send icon" 
                    className="w-5 h-5" 
                  />
                </button>
              </div>
              <div className="min-h-[24px] text-center" aria-live="polite">
                {submitStatus === 'success' && (
                  <span className="text-green-400 text-sm">Thanks! Your message has been sent.</span>
                )}
                {submitStatus === 'error' && (
                  <span className="text-red-400 text-sm">Something went wrong. Please try again.</span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
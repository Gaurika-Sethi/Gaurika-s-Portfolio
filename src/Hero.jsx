

const Hero = () => {
  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] mx-auto mt-20 p-8 rounded-[80px] 
                    bg-white/25 backdrop-blur-lg shadow-lg text-center border border-white/10">
      {/* Name */}
      <h1 className="text-9xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 text-transparent bg-clip-text">
        GAURIKA SETHI
      </h1>

      {/* Subtitle */}
      <p className="mt-10 text-[20px]">
        <span className="text-blue-400">UI/UX Designer</span> 
        <span> &amp; </span>
        <span>Full Stack Developer</span>
      </p>

      {/* Location & Email */}
      <div className="mt-6 flex flex-col gap-2 text-sm text-gray-400 items-center">
        <div className="flex items-center gap-2">
          <img src="location.png" alt="location" className="w-4 h-4" />
          <span>New Delhi, India</span>
        </div>
        <div className="flex items-center gap-2">
          <img src="mail.png" alt="mail" className="w-4 h-4" />
          <span>gaurikasethi88@gmail.com</span>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-6 mt-6">
        <a href="https://github.com" target="_blank" rel="noreferrer">
          <img src="github.png" alt="GitHub" className="w-[60px] h-[60px] p-2 rounded-[15px] bg-white/10 border-[#AEACAC] border-[1px] hover:bg-white/20 transition" />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          <img src="linkedin.png" alt="LinkedIn" className="w-[60px] h-[60px] p-2 rounded-[15px] bg-white/10 border-[#AEACAC] border-[1px] hover:bg-white/20 transition" />
        </a>
      </div>

      {/* Resume Button */}
      <div className="mt-8">
        <a
          href="/resume.pdf"
          download
          className="px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_15px_rgba(139,92,246,0.6)] hover:shadow-[0_0_25px_rgba(139,92,246,0.9)] transition"
        > 
          <img src="download.png" alt="download" className="w-4 h-4" /> 
          Download Resume
        </a>
      </div>
    </div>
  );
};

export default Hero;

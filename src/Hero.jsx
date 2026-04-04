const Hero = () => {
  return (
    <section id="hero" className="mt-14 h-screen flex items-center justify-center">
      <div
        className="w-[700px] h-[400px] p-8 rounded-[80px] 
        bg-white/30 backdrop-blur-lg text-center border border-white/10
        shadow-2xl"
        style={{
          animation: 'float 3s ease-in-out infinite'
        }}
      >
        {/* Name */}
        <h1 className="text-[75px] font-bold bg-gradient-to-r from-[#CFC5F9] via-[#8C5EF2] to-[#CFC5F9] text-transparent bg-clip-text font-['Inter']">
          GAURIKA SETHI
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-[22px] font-['Bai_Jamjuree'] leading-relaxed text-center">
          <span className="bg-gradient-to-r from-[#8299CA] to-[#FFFFFF] text-transparent bg-clip-text">
            Full Stack Developer
          </span>
          <span className="mx-2 text-[#B3B2B2]">•</span>
          <span className="bg-gradient-to-r from-[#FFFFFF] to-[#8299CA] text-transparent bg-clip-text">
            AI Systems
          </span>
          <span className="mx-2 text-[#B3B2B2]">•</span>
          <br />
          <span className="bg-gradient-to-r from-[#8299CA] to-[#FFFFFF] text-transparent bg-clip-text">
            Robotics &
          </span>
          <span className="ml-2 bg-gradient-to-r from-[#FFFFFF] to-[#8299CA] text-transparent bg-clip-text">
            Computer Vision
          </span>
        </p>
        {/* Location & Email */}
        <div className="mt-10 flex flex-row gap-8 text-[17px] text-gray-400 items-center justify-center font-['Inter']">
          <div className="flex items-center gap-2">
            <img src="location.png" alt="location" className="w-6 h-6" />
            <span>New Delhi, India</span>
          </div>
          <div className="flex items-center gap-2">
            <img src="mail.png" alt="mail" className="w-6 h-6" />
            <span>gaurikasethi88@gmail.com</span>
          </div>
        </div>

        {/* Social Links and Resume Button */}
        <div className="flex justify-center items-center gap-20 mt-8">
          {/* Social Links */}
          <div className="flex gap-6">
            <a href="https://github.com/Gaurika-Sethi" target="_blank" rel="noreferrer">
              <img
                src="github.png"
                alt="GitHub"
                className="w-[55px] h-[55px] p-2 rounded-[15px] bg-white/10 border-[#AEACAC] border-[1px] hover:bg-white/20 transition"
              />
            </a>
            <a href="https://www.linkedin.com/in/gaurika-sethi-53043b321?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">
              <img
                src="linkedin.png"
                alt="LinkedIn"
                className="w-[55px] h-[55px] p-2 rounded-[15px] bg-white/10 border-[#AEACAC] border-[1px] hover:bg-white/20 transition"
              />
            </a>
          </div>

          {/* Resume Button */}
          <a
            href="/Resume.pdf"
            download="Gaurika_Sethi_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_15px_rgba(139,92,246,0.6)] hover:shadow-[0_0_25px_rgba(139,92,246,0.9)] transition-all duration-300 hover:scale-105"
          >
            <img src="download.png" alt="download" className="w-6 h-6" />
            <span className="text-white font-semibold font-['Montserrat']">
              Download Resume
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;


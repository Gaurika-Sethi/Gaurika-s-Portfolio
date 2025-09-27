

const Navbar = () => {
  return (
    <div className="w-[350px] h-[70px] fixed top-12 left-1/2 -translate-x-1/2 
                    bg-linear-to-r from-[#a498ac] to-[#504163]  backdrop-blur-md border-white border-2 rounded-[35px] shadow-lg flex items-center justify-between gap-4 pl-4 pr-4 z-50">
      {/* Home */}
        <img src="home.png" alt="home" className="w-6 h-6" />

      {/* Profile */}
        <img src="about.png" alt="profile" className="w-6 h-6" />

      {/* Briefcase */}
        <img src="approach.png" alt="briefcase" className="w-6 h-6" />

      {/* Code */}
        <img src="skills.png" alt="code" className="w-6 h-6" />


      {/* Trophy */}
        <img src="projects.png" alt="trophy" className="w-6 h-6" />

      {/* Mail */}
        <img src="connect.png" alt="mail" className="w-6 h-6" />
    </div>
  );
};

export default Navbar;

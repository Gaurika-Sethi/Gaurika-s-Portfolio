import { useEffect, useRef, useState } from 'react'

export default function Projects() {
  const sectionRef = useRef(null)
  const [showHeading, setShowHeading] = useState(false)
  const [showTopRow, setShowTopRow] = useState(false)
  const [showBottomRow, setShowBottomRow] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onIntersect = (entries, obs) => {
      const entry = entries[0]
      if (entry.isIntersecting) {
        if (prefersReduced) {
          setShowHeading(true)
          setShowTopRow(true)
          setShowBottomRow(true)
        } else {
          setShowHeading(true)
          setTimeout(() => setShowTopRow(true), 300)
          setTimeout(() => setShowBottomRow(true), 650)
        }
        obs.disconnect()
      }
    }

    const observer = new IntersectionObserver(onIntersect, { root: null, threshold: 0.15 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
    const projects = [
      {
        title: "Skillaneous (AI Career Platform)",
        description:
          "Built a full-stack AI-powered career platform to help users generate resumes, analyze skill gaps, and follow personalized learning roadmaps. Focused on building a scalable backend architecture with clean data modeling and structured AI integration.",
        features:
          "Designed a decoupled system where AI handles content generation while templates control layout, ensuring consistent and ATS-friendly outputs. Implemented real-time PDF generation using Puppeteer, structured normalization layers for reliable AI responses, and efficient media handling using Multer and Cloudinary.",
        tags: [
          "Node.js",
          "Express",
          "MongoDB",
          "OpenAI API",
          "Puppeteer",
          "Cloudinary",
          "System Design",
        ],
        image: "logo.png",
        github: "https://github.com/Gaurika-Sethi/SKILLANEOUS.git",
      },
      {
        title: "Real-Time Human Motion Tracking",
        description:
          "Developed a real-time monocular vision pipeline to detect, track, and predict human motion using classical computer vision and state estimation techniques. Combined background subtraction, optical flow, and Kalman filtering to model and forecast trajectory under noisy observations.",
        features:
          "Designed a full tracking pipeline integrating MOG2-based detection, Lucas–Kanade optical flow for feature tracking, and a 4-state constant-velocity Kalman filter for forward prediction. Evaluated system performance through trajectory comparison, error analysis, and statistical visualization of prediction accuracy.",
        tags: [
          "Python",
          "OpenCV",
          "Kalman Filter",
          "Computer Vision",
          "State Estimation",
          "Signal Processing",
        ],
        image: "eye.png",
        github: "https://github.com/Gaurika-Sethi/Vision-Based-Object-Tracking-Motion-Prediction-for-Autonomous-Robots.git",
      },
      {
        title: "Logify (CLI Tool)",
        description:
          "A lightweight terminal session tracker that logs every command with readable timestamps, categories, and summaries.",
        features:
          "Developed features for searchable history, failure detection, session statistics, and exportable logs — making debugging and retrospectives effortless.",
        tags: ["Powershell", "SQLite", "Node.js", "CLI Tooling"],
        image: "clock.png",
        github: "https://github.com/Gaurika-Sethi/Terminal-recorder",
      },
      {
        title: "Code Reviewer Bot (VS Code Extension)",
        description:
          "Built an AI-powered code review extension for Visual Studio Code using Ollama and the DeepSeek Coder model. Enables offline, private, and fast code reviews without API keys or cloud dependency.",
        features:
          "Developed features for structured review output including Summary, Improvements, and Possible Bugs, making results beginner-friendly.",
        tags: ["VS Code API", "Ollama", "JavaScript", "Node.js", "DeepSeek Coder"],
        image: "codereview.png",
        github: "https://github.com/Gaurika-Sethi/Code-Reviewer-Bot-VS-Code-Extension-",
      },
    ]
  
  return (
    <section id="projects" ref={sectionRef} className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className={`text-5xl md:text-6xl font-bold bg-gradient-to-l from-[#FFFFFF] via-[#CFB1F3] to-[#9B5DE5] bg-clip-text text-transparent mb-16 text-center font-['Bai_Jamjuree'] transition-all duration-700 ease-out ${showHeading ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            Featured Projects
          </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => {
            const isTop = index < 2
            const visible = isTop ? showTopRow : showBottomRow
            return (
            <div
              key={index}
              className={`bg-[#323951] border border-[#656C81] shadow-lg rounded-2xl p-6 hover:scale-105 hover:bg-[#3a4259] hover:shadow-purple-500/20 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            >     

          <div className="flex gap-91">

          <div className="h-[60px] w-[55px] mb-6 flex justify-center items-center  rounded-lg bg-gradient-to-r from-[#573B71] to-[#2F385E] border-[#D0B2F9] border-2">
          <img
              src={`/${project.image}`}
              alt="Idea"
              className={`object-contain ${
                project.image === "logo.png" ? "w-14 h-14" : "w-10 h-10"
              }`}
              />                     
          </div> 
          {project.github && (   
            <a href={project.github} target="_blank" rel="noreferrer">
              <img
              src="github.png"
              alt="GitHub"
              className="w-[55px] h-[58px] p-1 rounded-[15px] bg-gradient-r from-[#D9D9D9] to-[#656161] border-[#AEACAC] border-2 hover:bg-white/20 transition"
              />
            </a>
          )}

            </div>           

                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-[25px] font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
                <p className="text-[#DBDADA] text-[15px] mb-2">{project.description}</p>
                {project.features && (
                  <p className="text-[#BDB3B3] text-[13px] mb-4">
                    {project.features}
                  </p>
                )}
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm rounded-full bg-[#444B61] border-[#2A3042] text-[#DBDADA] hover:bg-purple-600 hover:text-white transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )})}
          </div>
        </div>
      </section>
    )
  }
  
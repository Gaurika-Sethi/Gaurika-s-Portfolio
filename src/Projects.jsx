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
        title: "Code Reviewer Bot (VS Code Extension)",
        description:
          "Built an AI-powered code review extension for Visual Studio Code using Ollama and the DeepSeek Coder model. Enables offline, private, and fast code reviews without API keys or cloud dependency.",
        features:
          "Developed features for structured review output including Summary, Improvements, and Possible Bugs, making results beginner-friendly.",
        tags: ["VS Code API", "Ollama", "JavaScript", "Node.js", "DeepSeek Coder"],
        image: "codereview.png",
        github: "https://github.com/Gaurika-Sethi/Code-Reviewer-Bot-VS-Code-Extension-",
      },
      {
        title: "PageSnap (Web Application)",
        description:
          "Built a web application for book lovers to store, organize, and personalize their favorite quotes. Enables users to sort quotes book-wise, access an integrated dictionary for difficult words, and create text-based or image-based stickers.",
        features:
          "Added an AI-powered chatbot to provide personalized book recommendations based on stored quotes and user preferences.",
        tags: [
          "React",
          "Tailwind CSS",
          "Node.js",
          "Express",
          "MongoDB",
          "OpenAI API",
        ],
        image: "book.png",
        github: "https://github.com/Gaurika-Sethi/PageSnap",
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
        title: "Heart Attack Risk Predictor (Machine Learning Web App)",
        description:
          "Developed an interactive ML web app to predict heart disease risk using patient health parameters. Implemented ensemble models with Streamlit, achieving interpretable and data-driven predictions.",
        features:
          "Integrated SHAP-based visual insights, a dynamic risk dashboard with probability indicators, and an optional FastAPI backend for API integration. Dockerized for seamless deployment and reproducibility.",
        tags: [
          "Streamlit",
          "Scikit-learn",
          "SHAP",
          "FastAPI",
          "Docker",
          "Python",
          "Pandas",
          "Matplotlib",
        ],
        image: "brain.png",
        github: "https://github.com/Gaurika-Sethi/Heart-Attack-Risk-Prediction-ML-Web-App-",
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
          className="w-10 h-10 object-contain"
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
  
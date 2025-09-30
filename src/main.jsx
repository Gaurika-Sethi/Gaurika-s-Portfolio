import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import About from './About.jsx'
import Projects from './Projects.jsx'
import Approach from './Approach.jsx'
import Contact from './Contact.jsx'
import Skills from './Skiils.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar/>
    <Hero/>
    <About/>
    <Projects/>
    <Approach/>
    <Skills/>
    <Contact/>
    <App />
  </StrictMode>,
)

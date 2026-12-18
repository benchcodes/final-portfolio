import Header from './components/Header'
import Profile from './components/Profile'
import NameSection from './components/NameSection'
import AboutMe from './components/AboutMe'
import Skills from './components/Skills'
import Project from './components/Project'
import Awards from './components/Awards'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PortfolioEditor from './components/PortfolioEditor'
import './App.css'

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

  if (currentPath === '/admin') {
    return <PortfolioEditor onClose={() => window.location.assign('/')} />
  }

  return (
    <>
      <Header />
      <div id="home" className="hero-section relative flex flex-col items-center justify-center overflow-hidden bg-black py-16 pt-32">
        <Profile />
        <NameSection />
      </div>
      <div id="about">
        <AboutMe />
      </div>
      <div id="skills">
        <Skills />
      </div>
      <div id="projects">
        <Project />
      </div>
      <Awards />
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </>
  )
}

export default App

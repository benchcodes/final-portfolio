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
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <div id="home" className="hero-section relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-32 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10 lg:gap-16">
            <NameSection />
            <Profile />
          </div>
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
      </main>
      <Footer />
    </>
  )
}

export default App

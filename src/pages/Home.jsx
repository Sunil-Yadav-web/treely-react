import About from '../components/About/About'
import Contact from '../components/Contact/Contact'
import Cursor from '../components/Cursor/Cursor'
import Footer from '../components/Footer/Footer'
import Header from '../components/Header/Header'
import Hero from '../components/Hero/Hero'
import Projects from '../components/Projects/Projects'
import Services from '../components/Services/Services'
import Team from '../components/Team/Team'
import './Home.css'

const Home = () => {
  return (
    <>
      <Cursor />
      <header>
        <Header />
      </header>
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Team />
        <Contact />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  )
}

export default Home

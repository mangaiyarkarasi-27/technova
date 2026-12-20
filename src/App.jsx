
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Services from './components/Services'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

import { ThemeProvider } from './context/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <Navbar />

      <main>
        <Hero />
        <Products />
        <Services />
        <About />
        <Contact />
      </main>

      <Footer />
    </ThemeProvider>
  )
}

export default App

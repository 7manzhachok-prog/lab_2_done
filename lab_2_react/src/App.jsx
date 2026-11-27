import Header from './components/Header'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Header name="Манжара Максим Віталійович" role="Студент, початківець веброзробник" />
      <main>
        <About />
        <Experience />
        <Education />
        <Skills />
      </main>
      <Footer />
    </div>
  )
}

export default App

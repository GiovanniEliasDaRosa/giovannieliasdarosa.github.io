import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import { ThemeProvider } from "./contexts/ThemeContext";

function App() {
  return (
    <>
      <ThemeProvider>
        <Header />

        <main>
          <Hero />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </ThemeProvider>
    </>
  );
}

export default App;

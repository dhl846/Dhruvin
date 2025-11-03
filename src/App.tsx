import { useTheme } from './hooks/useTheme';
import Header from './components/Header';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-gray-900' : 'bg-white'
      }`}
    >
      <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      <Header isDark={isDark} />
      <main>
        <Hero isDark={isDark} />
        <Experience isDark={isDark} />
        <Skills isDark={isDark} />
        <Education isDark={isDark} />
        <Certifications isDark={isDark} />
      </main>
      <Footer isDark={isDark} />
    </div>
  );
}

export default App;

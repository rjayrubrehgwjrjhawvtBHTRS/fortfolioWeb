// src/App.jsx
import styles from './App.module.css';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/Hero/Hero';
import { Education } from './components/Education/Education'; // Imported Education
import { Projects } from './components/Projects/Projects';
import { Contact } from './components/Contact/Contact';

function App() {
  return (
    <div className={styles.App}>
      <Navbar />
      <Hero />
      <Education /> 
      <Projects />
      <Contact />
    </div>
  )
}

export default App;
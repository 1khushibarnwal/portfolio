import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CurrentlyExploring from './components/CurrentlyExploring';
import Journey from './components/Journey';
import GitHubActivity from './components/GitHubActivity';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <CurrentlyExploring />
          <Journey />
          <GitHubActivity />
          <Contact />
        </main>
        <Footer />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

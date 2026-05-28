import { MotionProvider } from './hooks/useMotionContext.jsx';
import { useLenis } from './hooks/useLenis.js';
import BackgroundFX from './components/BackgroundFX.jsx';
import FloatingNav from './components/FloatingNav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Timeline from './components/Timeline.jsx';
import Work from './components/Work.jsx';
import Expertise from './components/Expertise.jsx';
import Credentials from './components/Credentials.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useLenis();

  return (
    <MotionProvider>
      <div className="relative min-h-screen w-full">
        <BackgroundFX />
        <FloatingNav />
        <Hero />
        <About />
        <Timeline />
        <Work />
        <Expertise />
        <Credentials />
        <Contact />
        <Footer />
      </div>
    </MotionProvider>
  );
}

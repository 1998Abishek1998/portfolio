import { MotionConfig } from "framer-motion";
import { About, Contact, Home } from "./pages";
import Parallax from './components/parallax/Parallax'
import Layout from './components/Layout';
import CaseStudies from './pages/CaseStudies'
import Projects from './pages/Project/Projects'
import Experience from './components/Experience';

const App = () => {
  return (
    <MotionConfig reducedMotion='user'>
      <main className='bg-black-500'>
        <Layout>
          <Home />
          <About />
          <Parallax />
          <CaseStudies />
          <Projects />
          <Experience />
          <Contact />
        </Layout>
      </main>
    </MotionConfig>
  );
};

export default App;

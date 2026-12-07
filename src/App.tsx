import { MotionConfig } from "framer-motion";
import Footer from "./components/Footer";
import Layout from "./components/Layout";
import About from "./sections/About";
import CaseStudies from "./sections/CaseStudies";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Parallax from "./sections/Parallax";
import Projects from "./sections/Projects";

const App = () => (
  <MotionConfig reducedMotion="user">
    <Layout>
      <main>
        <Hero />
        <About />
        <Parallax />
        <CaseStudies />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </Layout>
  </MotionConfig>
);

export default App;

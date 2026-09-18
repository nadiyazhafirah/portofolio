import type { NextPage } from "next";
import <Hero></Hero> from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from 

const Home: NextPage = () => {
  return (
    <div>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
};

export default Home;
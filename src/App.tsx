import AboutMe from "./components/sections/About-Me";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import BehindTheWork from "./components/sections/BehindTheWork";
import { Analytics } from "@vercel/analytics/next";

export default function App() {
  return (
    <main className="overflow-x-clip bg-white">
      <Hero />
      <AboutMe />
      <BehindTheWork />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

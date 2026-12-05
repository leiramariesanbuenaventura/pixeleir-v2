import AboutMe from "./components/sections/About-Me";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";

export default function App() {
  return (
    <main className="overflow-x-clip bg-white">
      <Hero />
      <AboutMe />
      <Skills />
    </main>
  );
}

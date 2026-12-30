import { Header } from "@/components/Header";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Projects } from "@/components/sections/Projects";
import { AiInfra, Architecture, BlogPreview, Contact, Distributed, Experience, Footer, OpenSource } from "@/components/sections/Sections2";
import { hasResume } from "@/lib/resume";

export default function Home() {
  const resume = hasResume();
  return (
    <>
      <Header />
      <main id="main">
        <Hero hasResume={resume} resumeHref="/resume.pdf" />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Architecture />
        <Distributed />
        <AiInfra />
        <OpenSource />
        <BlogPreview />
        <Contact hasResume={resume} />
      </main>
      <Footer />
    </>
  );
}

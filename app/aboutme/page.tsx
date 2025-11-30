import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutMe from "../components/AboutMe";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import Skills from "../components/Skills";
import WorkExperience from "../components/WorkExperience";
import EducationHistory from "../components/EducationHistory";
import ActivityAndProjects from "../components/ActivityAndProjects";
import Footer from "../components/Footer";

export const dynamic = "force-dynamic";

export default function About() {
  return (
    <div className="min-h-screen overflow-x-hidden background-color-primary">
      <Navbar />
      <Hero />
      <AboutMe />
      <EducationHistory />
      <WorkExperience />
      <ActivityAndProjects />
      <Services />
      <Portfolio />
      <Skills />
      <Footer />
    </div>
  );
}

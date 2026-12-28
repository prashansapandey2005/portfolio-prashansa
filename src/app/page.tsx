import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import { Achievements } from "@/components/Achievements";
import { Certifications } from "@/components/Certifications";
import { OpenToRoles } from "@/components/OpenToRoles";
import { ResumeContact } from "@/components/ResumeContact";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Publications />
      <Achievements />
      <Certifications />
      <OpenToRoles />
      <ResumeContact />
    </main>
  );
}


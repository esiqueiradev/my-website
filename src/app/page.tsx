import SectionWrapper from './components/SectionWrapper'
import HomeSection from './components/HomeSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import ContactsSection from './components/ContactsSection'

export default function Page() {
  return (
    <main>
      <SectionWrapper id="home">
        <HomeSection />
      </SectionWrapper>
      <SectionWrapper id="about">
        <AboutSection />
      </SectionWrapper>
      <SectionWrapper id="skills">
        <SkillsSection />
      </SectionWrapper>
      <SectionWrapper id="experience">
        <ExperienceSection />
      </SectionWrapper>
      <SectionWrapper id="projects">
        <ProjectsSection />
      </SectionWrapper>
      <SectionWrapper id="contacts">
        <ContactsSection />
      </SectionWrapper>
    </main>
  )
}

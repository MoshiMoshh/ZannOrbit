import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/data/projects';
import { RevealOnScroll } from '@/components/animation/RevealOnScroll';

export function FeaturedProjects() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="projects" className="py-28 relative">
      <div className="section-divider absolute top-0 left-0 right-0" />

      <Container>
        <RevealOnScroll variant="fade-up">
          <SectionTitle
            eyebrow="FEATURED PROJECTS"
            action={{ label: 'GITHUB PROFILE', href: 'https://github.com/MoshiMoshh' }}
          />
        </RevealOnScroll>

        <RevealOnScroll variant="scale-up" stagger={0.12} className="grid md:grid-cols-2 gap-6">
          {featuredProjects.map((project, idx) => (
            <div key={idx} className="h-full">
              <ProjectCard {...project} />
            </div>
          ))}
        </RevealOnScroll>
      </Container>
    </section>
  );
}

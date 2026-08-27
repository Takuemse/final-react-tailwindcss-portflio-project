import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import SectionTitle from "../components/SectionTitle/SectionTitle";

const Projects = () => {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="bg-[var(--color-bg)] px-6 py-24 transition-colors duration-300 md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Selected Work"
          title="Projects"
          description="A few builds that show how I think, not just what I can code."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/projects"
            className="rounded-full border border-[var(--color-border)] px-6 py-3 font-[Manrope] text-sm font-medium text-[var(--color-text)] transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-text)]"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;

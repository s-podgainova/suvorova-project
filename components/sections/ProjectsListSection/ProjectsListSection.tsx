import { ProjectsList } from "@/components/projects/ProjectsList/ProjectsList";
import { Container } from "@/components/ui/Container/Container";
import { projects } from "@/data/projects/projectsData";

export const ProjectsListSection = () => {
  return (
    <section>
      <Container>
        <ProjectsList projects={projects} variant="catalog" />
      </Container>
    </section>
  );
};

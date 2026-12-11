import { pageMetadata } from "@/app/pageMetadata";

import { ProjectsListSection } from "@/components/sections/ProjectsListSection/ProjectsListSection";

export const metadata = pageMetadata(
  "/projects/",
  "Проекты жилых интерьеров",
  "Квартиры и жилые пространства, над которыми я работала. Фотографии интерьеров, площадь и расположение каждого проекта Софьи-Марии Суворовой.",
);

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsListSection />
    </main>
  );
}

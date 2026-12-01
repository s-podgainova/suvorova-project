import type { Metadata } from "next";

import { ProjectsListSection } from "@/components/sections/ProjectsListSection/ProjectsListSection";

export const metadata: Metadata = {
  "title": "Проекты жилых интерьеров",
  "description": "Квартиры и жилые пространства, над которыми я работала. Фотографии интерьеров, площадь и расположение каждого проекта Софьи-Марии Суворовой."
};

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsListSection />
    </main>
  );
}

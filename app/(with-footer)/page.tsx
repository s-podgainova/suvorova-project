import type { Metadata } from "next";

import { IntroSection } from "@/components/sections/IntroSection/IntroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection/ProjectsSection";

export const metadata: Metadata = {
  "title": "Дизайн жилых интерьеров в Санкт-Петербурге",
  "description": "Я Софья-Мария Суворова, дизайнер интерьеров из Санкт-Петербурга. Создаю жилые пространства, в которых продуманные решения сочетаются с характером и ощущением дома."
};

export default function Home() {
  return (
    <main className="page">
      <IntroSection />
      <ProjectsSection />
    </main>
  );
}

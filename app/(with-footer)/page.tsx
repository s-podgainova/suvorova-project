import { pageMetadata } from "@/app/pageMetadata";

import { IntroSection } from "@/components/sections/IntroSection/IntroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection/ProjectsSection";

export const metadata = pageMetadata(
  "/",
  "Дизайн жилых интерьеров в Санкт-Петербурге",
  "Я Софья-Мария Суворова, дизайнер интерьеров из Санкт-Петербурга. Создаю жилые пространства, в которых продуманные решения сочетаются с характером и ощущением дома.",
);

export default function Home() {
  return (
    <main className="page">
      <IntroSection />
      <ProjectsSection />
    </main>
  );
}

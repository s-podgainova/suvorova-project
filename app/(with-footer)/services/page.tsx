import { pageMetadata } from "@/app/pageMetadata";

import { ServicesIntroSection } from "@/components/sections/ServicesIntroSection/ServicesIntroSection";
import { ServicesSection } from "@/components/sections/ServicesSection/ServicesSection";

export const metadata = pageMetadata(
  "/services/",
  "Дизайн интерьера — услуги и стоимость",
  "От помощи с отдельными решениями до сопровождения проекта на всех этапах. Форматы работы, стоимость и этапы создания интерьера с Софьей-Марией Суворовой.",
);

export default function ServicesPage() {
  return (
    <main className="page">
      <ServicesIntroSection />
      <ServicesSection />
    </main>
  );
}

import type { Metadata } from "next";

import { ServicesIntroSection } from "@/components/sections/ServicesIntroSection/ServicesIntroSection";
import { ServicesSection } from "@/components/sections/ServicesSection/ServicesSection";

export const metadata: Metadata = {
  "title": "Дизайн интерьера — услуги и стоимость",
  "description": "От помощи с отдельными решениями до сопровождения проекта на всех этапах. Форматы работы, стоимость и этапы создания интерьера с Софьей-Марией Суворовой."
};

export default function ServicesPage() {
  return (
    <main className="page">
      <ServicesIntroSection />
      <ServicesSection />
    </main>
  );
}

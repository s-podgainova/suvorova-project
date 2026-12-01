import type { Metadata } from "next";

import { AboutSection } from "@/components/sections/AboutSection/AboutSection";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { Container } from "@/components/ui/Container/Container";

import styles from "./page.module.css";

export const metadata: Metadata = {
  "title": "Обо мне — Софья-Мария Суворова",
  "description": "Я Софья, дизайнер жилых интерьеров из Санкт-Петербурга. Рассказываю, что для меня важно в работе и как из диалога с человеком складывается интерьер."
};

export default function AboutPage() {
  return (
    <main className="page">
      <Container>
        <AboutSection />
        <div className={styles.actions}>
          <ButtonLink href="/services">Услуги и цены</ButtonLink>
        </div>
      </Container>
    </main>
  );
}

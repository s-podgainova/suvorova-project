import { pageMetadata } from "@/app/pageMetadata";

import { AboutSection } from "@/components/sections/AboutSection/AboutSection";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { Container } from "@/components/ui/Container/Container";

import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/about/",
  "Обо мне — Софья-Мария Суворова",
  "Я Софья, дизайнер жилых интерьеров из Санкт-Петербурга. Рассказываю, что для меня важно в работе и как из диалога с человеком складывается интерьер.",
);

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

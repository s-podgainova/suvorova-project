import type { Metadata } from "next";

import { ContactsBlock } from "@/components/layout/Footer/ContactsBlock";

export const metadata: Metadata = {
  "title": "Контакты — обсудим ваш интерьер",
  "description": "Расскажите о своём пространстве и о том, каким вы хотите его видеть. Почта и мессенджеры для связи с дизайнером интерьеров Софьей-Марией Суворовой, Санкт-Петербург."
};

export default function ContactsPage() {
  return <ContactsBlock headingAs="h1" />;
}

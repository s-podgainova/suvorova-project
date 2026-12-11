import { pageMetadata } from "@/app/pageMetadata";

import { ContactsBlock } from "@/components/layout/Footer/ContactsBlock";

export const metadata = pageMetadata(
  "/contacts/",
  "Контакты — обсудим ваш интерьер",
  "Расскажите о своём пространстве и о том, каким вы хотите его видеть. Почта и мессенджеры для связи с дизайнером интерьеров Софьей-Марией Суворовой, Санкт-Петербург.",
);

export default function ContactsPage() {
  return <ContactsBlock headingAs="h1" />;
}

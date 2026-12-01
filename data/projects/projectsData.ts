import { Project } from "@/types/project";

import { cover as composerCover, gallery as composerGallery } from "./composerImages";
import { cover as gloraCover, gallery as gloraGallery } from "./gloraImages";
import { cover as gloraPinkCover, gallery as gloraPinkGallery } from "./gloraPinkImages";
import { cover as mistolaCover, gallery as mistolaGallery } from "./mistolaImages";
import { cover as seasideCover, gallery as seasideGallery } from "./seasideImages";

export const projects: Project[] = [
  {
    slug: "mistola-hills",
    type: "Квартира",
    title: "ЖК «Мистола Хилз»",
    featureOrder: 1,
    area: "97 м²",
    location: "Санкт-Петербург",
    cover: mistolaCover,
    coverAlt: "ЖК Мистола Хилз",
    gallery: mistolaGallery,
  },
  {
    slug: "glorax-vasileostrovsky",
    type: "Розовая квартира",
    title: "ЖК «GloraX Василеостровский»",
    featureOrder: 2,
    area: "39 м²",
    location: "Санкт-Петербург",
    cover: gloraPinkCover,
    coverAlt: "ЖК GloraX Василеостровский",
    gallery: gloraPinkGallery,
  },
  {
    slug: "composers-street",
    type: "Спальня",
    title: "Улица Композиторов",
    featureOrder: 3,
    area: "26 м²",
    location: "Санкт-Петербург",
    cover: composerCover,
    coverAlt: "Улица Композиторов",
    gallery: composerGallery,
  },
  {
    slug: "seaside-promenade",
    type: "Квартира",
    title: "ЖК «Морская Набережная»",
    featureOrder: 4,
    area: "67 м²",
    location: "Санкт-Петербург",
    cover: seasideCover,
    coverAlt: "ЖК Морская Набережная",
    gallery: seasideGallery,
  },
  {
    slug: "glorax",
    type: "Квартира",
    title: "ЖК GloraX",
    area: "73 м²",
    location: "Санкт-Петербург",
    cover: gloraCover,
    coverAlt: "ЖК GloraX",
    gallery: gloraGallery,
  },
];

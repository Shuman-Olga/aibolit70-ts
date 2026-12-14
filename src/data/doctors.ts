import { ROUTES } from "@/routing/paths";

/** Shared doctor identity and portrait data used by the homepage and profile pages. */
export const DOCTORS = {
  sadovnikova: {
    name: "Садовникова Елена Геннадьевна",
    role: "Педиатр · аллерголог",
    image: "/images/doctors/Sadovnikova_Elena_Gennadevna.webp",
    initials: "ЕС",
    href: ROUTES.doctorSadovnikova,
  },
  petuhova: {
    name: "Петухова Ольга Викторовна",
    role: "Главный врач · педиатр",
    image: "/images/doctors/Petuhova_Olga_Viktorovna.webp",
    initials: "ОП",
    href: ROUTES.doctorPetuhova,
  },
  shevchenko: {
    name: "Шевченко Анастасия Николаевна",
    role: "Педиатр · неонатолог",
    image: "/images/doctors/Shevchenko_Anastasiya_Nikolaevna.webp",
    initials: "АШ",
    href: ROUTES.doctorShevchenko,
  },
  ostrouhova: {
    name: "Остроухова Наталья Петровна",
    role: "Педиатр · остеопат (с 05.07.2026)",
    image: "/images/doctors/Ostrouhova_Natalya_Petrovna.webp",
    initials: "НО",
    href: ROUTES.doctorOstrouhova,
  },
} as const;

export const HOME_DOCTORS = Object.values(DOCTORS);

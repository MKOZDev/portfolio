const rawProjects = [
  {
    title: "Prescoph",
    description:
      "Strona firmy zajmującej się zarządzaniem wierzytelnościami i obsługą należności dla klientów biznesowych.",
    image: "prescoph.png",
    tech: ["Next.js", "Tailwind CSS", "Wordpress", "GraphQl"],
    link: "https://www.prescoph.com/",
  },
  {
    title: "Carp Gate",
    description:
      "Sklep internetowy z artykułami wędkarskimi, oferujący sprzęt i akcesoria dla wędkarzy na różnym poziomie zaawansowania.",
    image: "carpgate.png",
    tech: ["Next.js", "Tailwind CSS", "WooCommerce", "REST API"],
    link: "https://carpgate.com/",
  },
  {
    title: "Corezano",
    description:
      "Sklep internetowy z komponentami PC — karty graficzne i procesory.",
    image: "corezano.png",
    tech: ["Next.js", "Tailwind CSS", "WooCommerce", "GraphQL", "TypeScript"],
    link: "https://corezano.eu/",
    unoptimized: true,
  },
  {
    title: "Body Balans Massage",
    description: "Strona internetowa dla salonu masażu",
    image: "bodybalans.png",
    tech: ["HTML", "CSS", "Wordpress", "PHP", "JavaScript"],
    link: "https://bodybalansmassage.nl/",
  },
  {
    title: "Słowa na papierze",
    description: "Strona internetowa dla osoby, która oferuje pomoc naukową.",
    image: "slowanaczasie2.png",
    tech: ["HTML", "CSS", "PHP", "JavaScript"],
    link: "https://slowanapapierze.pl/",
  },
];

export const projectsItems = rawProjects.map((project, index) => ({
  id: String(index + 1),
  ...project,
}));

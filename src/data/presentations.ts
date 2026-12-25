export interface PresentationResource {
  code: "SLD" | "SHT" | "PRN";
  title: string;
  category: "Curso UCAB" | "Charlas" | "Producto" | "Antropología";
  tags: string;
  url: string;
  embedUrl?: string;
}

const toEmbed = (pubUrl: string) => pubUrl.replace("/pub?", "/embed?");

const rawSlides: Array<Omit<PresentationResource, "embedUrl">> = [
  {
    code: "SLD",
    title: "Tesis de Antropología de la Muerte (UCV · 2019)",
    category: "Antropología",
    tags: "ANTROPOLOGÍA · UCV · 2019 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vQ7Cu4pA9Ks07FiXHBHAXP8SOouJpUWah5hnPVqr7btkqdBqMdNmd21gfntvfLkKOJb5hVyz1z83WwS/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Neuromotivación en contextos difíciles (2019)",
    category: "Charlas",
    tags: "CHARLA · NEUROMOTIVACIÓN · 2019 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vSGMbFQjl0zw4mYgNHTt_p53vdeO6awN18JHUvtV30AMl8GWjWxpZLcyiJtLrofdRn3nxMHbzpVv5id/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Giftinion — Pitch Start-Up Chile (2016)",
    category: "Producto",
    tags: "STARTUPS · RESEARCH · START-UP CHILE · 2016",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vQ_chKdJGA1ybgyCsu9OOAT9yo8nRRHutfKnN8o2gheV6xfAa4Ld4oF7NtKQuHWvXC7tfgUg0q8UXM3/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Charla: El Reloj de Productividad (2015)",
    category: "Charlas",
    tags: "SISTEMAS · FOCO · PRODUCTIVIDAD · 2015",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vSInzX76o0JYj8ASprxOe8rWQ1pnjv8xTjz10eLau0UBmCyeOU_LR6igsOLUzUwmPTZRFmOkSmEb-Ko/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Fundación InterEncuentros — Catálogo (2014)",
    category: "Antropología",
    tags: "FUNDACIÓN INTERENCUENTROS · PROGRAMA APERTURA · 2014 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vRaFihkZ79KzpDr3zrQNkZiZ8d2dD_irBbKC-JdcC5dcqgj8y1b4j3J_JRfJvNjnZeCzfbMgl157gxe/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "PRN",
    title: "IA Generativa y ChatGPT en la práctica (Ceuta 2023)",
    category: "Charlas",
    tags: "IA · CONFERENCIA · BIBLIOTECA ADOLFO SUÁREZ · PRENSA",
    url: "https://www.laverdaddeceuta.com/tecnologia/noticias/sociedad/tecnologia/la-biblioteca-adolfo-suarez-acoge-una-charla-sobre-inteligencia-artificial-y-chatgpt",
  },
  {
    code: "SLD",
    title: "Clase 1 — Comportamiento del Consumidor (UCAB · 2016)",
    category: "Curso UCAB",
    tags: "CURSO UCAB · CONSUMIDOR · 2016 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vTkvabJJpf84hqwVLnpGKSbZVmvQBjS9435kHcSDUUk7ZA3xxdLNzKxG4TeQ_eF37Qv4jv6JA-5xTMC/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Clase 2 — Comportamiento del Consumidor (UCAB · 2016)",
    category: "Curso UCAB",
    tags: "CURSO UCAB · CONSUMIDOR · 2016 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vS730RAAJAeTOTd8lBE2aOZStOk8kp6_Yj9LBDY20lxZ-hP0OPBw1mgkEpr9Dg3Ryym_BVB-47tgl89/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Clase 3 — Comportamiento del Consumidor (UCAB · 2016)",
    category: "Curso UCAB",
    tags: "CURSO UCAB · CONSUMIDOR · 2016 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vTuVWpvfMiBscanuIrXPKM-2VTsUMZaqQBvIgSgXP6JbXL0chfRCuiZpF6o1pn_DZi4lKua0tPoR1qG/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Clase 4 — Comportamiento del Consumidor (UCAB · 2016)",
    category: "Curso UCAB",
    tags: "CURSO UCAB · CONSUMIDOR · 2016 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vQuMY-3f8_VCHpwuHvI4kKdKeMe7N_Pf9bzRlbUqLiPiX7l6ziNUYvWceuybAms1etpDFsN8LKafdpU/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Clase 5 — Comportamiento del Consumidor (UCAB · 2016)",
    category: "Curso UCAB",
    tags: "CURSO UCAB · CONSUMIDOR · 2016 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vQeoylvYF4znpx78Q3Jv0HtYAIAwDfY-J-iTP6OXTFihefGuBu8rNsey37Rd7v5KcR2QNT0b5wh11oD/pub?start=false&loop=false&delayms=3000",
  },
  {
    code: "SLD",
    title: "Clase 6 — Comportamiento del Consumidor (UCAB · 2016)",
    category: "Curso UCAB",
    tags: "CURSO UCAB · CONSUMIDOR · 2016 · GOOGLE SLIDES",
    url: "https://docs.google.com/presentation/d/e/2PACX-1vSTFhjrHhnqZRjJ8hfkBf3OMgWfY5YYQZZZzH8fe4G6vRKEVdi02jnH5yE_NFI_SFMa0Ks4kXrgydCV/pub?start=false&loop=false&delayms=3000",
  },
];

export const workshopResources: PresentationResource[] = rawSlides.map((item) => ({
  ...item,
  embedUrl:
    item.code === "SLD" && item.url.includes("docs.google.com/presentation")
      ? toEmbed(item.url)
      : undefined,
}));

export const workshopCategories = [
  "Todas",
  "Charlas",
  "Curso UCAB",
  "Producto",
  "Antropología",
] as const;

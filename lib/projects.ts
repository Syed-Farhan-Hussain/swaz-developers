/**
 * Real SWAZ Developers house photographs stored in /public/images/projects/.
 *
 * Labels are strictly descriptive — no project names, sectors, or client
 * details are invented. Update titles, locations, and summaries here as
 * project details become available.
 */
export type ProjectCategory = "Exterior" | "Detailing" | "Architectural Design";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  cover: string;
  coverAlt: string;
  summary: string;
  /** Optional extra framing classes (e.g., to crop letterbox margins cleanly). */
  imageClass?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "contemporary-elevation",
    title: "Contemporary Three-Storey Elevation",
    category: "Architectural Design",
    tag: "Architectural Elevation",
    cover: "/images/projects/5.jpeg",
    coverAlt:
      "Contemporary three-storey residential facade with warm architectural contour lighting, glass balconies, and landscaped front",
    summary:
      "Layered modern geometry defined by warm linear lighting, deep framed volumes, and glass balconies.",
    imageClass: "scale-[1.52]",
    featured: true,
  },
  {
    slug: "twilight-stone-facade",
    title: "Residential Exterior — Dusk",
    category: "Exterior",
    tag: "Residential Construction",
    cover: "/images/projects/1.jpeg",
    coverAlt:
      "Residential house exterior at twilight featuring textured stone cladding, dark vertical architectural fins, and warm soffit lighting",
    summary:
      "Textured stone masonry balanced against dark vertical fins and warm architectural downlighting.",
    featured: true,
  },
  {
    slug: "angled-facade-perspective",
    title: "Custom Home — Facade & Approach",
    category: "Exterior",
    tag: "Custom Home Construction",
    cover: "/images/projects/2.jpeg",
    coverAlt:
      "Angled dusk view of a modern residence showing upper stone cladding, recessed timber porch, tiled driveway, and dark steel gate",
    summary:
      "A layered residential frontage combining natural stone, recessed porch lighting, and custom metalwork.",
    featured: true,
  },
  {
    slug: "night-elevation-lighting",
    title: "Illuminated Night Elevation",
    category: "Exterior",
    tag: "Exterior Lighting & Finish",
    cover: "/images/projects/3.jpeg",
    coverAlt:
      "Night-time front elevation of an illuminated residence with open double gates, warm porch lights, and textured stone facade",
    summary:
      "Architectural lighting designed to accentuate material depth, clean lines, and evening presence.",
    featured: true,
  },
  {
    slug: "timber-entrance-detailing",
    title: "Entrance Porch & Timber Detailing",
    category: "Detailing",
    tag: "Finishing & Interiors",
    cover: "/images/projects/4.jpeg",
    coverAlt:
      "Covered residential entrance with solid polished timber doors, warm recessed cove ceiling lighting, lantern pendant, and patterned floor tiles",
    summary:
      "Solid wood joinery, warm recessed ceiling coves, and precision granite and tilework at the main entrance.",
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

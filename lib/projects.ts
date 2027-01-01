/**
 * Real SWAZ Developers photographs stored in /public/images/projects/.
 *
 * Images 1.jpeg–4.jpeg document four distinct views of one completed residential house:
 *   1.jpeg (768x1024, 3:4 portrait)  — Twilight front elevation & entrance approach
 *   2.jpeg (768x1024, 3:4 portrait)  — Upper facade geometry, stone cladding & vertical fins
 *   3.jpeg (1024x768, 4:3 landscape) — Interior granite staircase, backlit niches & cove ceiling
 *   4.jpeg (1024x768, 4:3 landscape) — Night rooftop terrace & illuminated pavilion
 *
 * Image 5-cropped.jpeg is a non-destructive cropped derivative of 5.jpeg (black letterbox
 * bars removed) showing a three-storey contemporary architectural elevation study.
 *
 * Labels are strictly descriptive — no project names, sectors, or client details are invented.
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
  /** Optional extra framing classes. */
  imageClass?: string;
  featured?: boolean;
};

export type ResidenceChapter = {
  id: string;
  index: string;
  label: string;
  title: string;
  detail: string;
  specs: string;
  src: string;
  alt: string;
  orientation: "portrait" | "landscape";
};

/**
 * Multi-angle architectural monograph for the single completed residence (images 1–4).
 */
export const residenceMonograph = {
  eyebrow: "Featured Residence · 04 Views",
  title: "Stone, Timber & Twilight.",
  subtitle:
    "Four perspectives of a single completed residence — from the street-level facade and upper architectural fins to the granite staircase interior and illuminated rooftop terrace.",
  chapters: [
    {
      id: "twilight-elevation",
      index: "01",
      label: "Front Elevation",
      title: "Twilight Approach & Entry",
      detail:
        "Textured natural stone masonry paired with dark architectural fins, warm recessed soffit lighting, and solid espresso timber doors framing the tiled car porch.",
      specs: "Exterior Facade · Natural Stone & Steel",
      src: "/images/projects/1.jpeg",
      alt: "Clean twilight front elevation of a completed residence with textured stone cladding, dark vertical fins, open steel gates, tiled car porch, and dark polished timber doors",
      orientation: "portrait",
    },
    {
      id: "facade-geometry",
      index: "02",
      label: "Architectural Massing",
      title: "Vertical Fins & Recessed Volumes",
      detail:
        "Deep cantilevered frames and rhythmic charcoal fins cast crisp architectural lines against the dusk sky, balancing warm stone textures with clean horizontal railings.",
      specs: "Upper Elevation · Cantilevered Geometry",
      src: "/images/projects/2.jpeg",
      alt: "Low-angle twilight view of the upper residential facade highlighting dark vertical architectural fins, stone cladding, recessed balcony downlights, and horizontal steel railings",
      orientation: "portrait",
    },
    {
      id: "interior-circulation",
      index: "03",
      label: "Interior Craft",
      title: "Granite Staircase & Backlit Niches",
      detail:
        "Polished black granite treads, brushed stainless steel balustrade, recessed stone wall niches with warm accent light, and an amber cove ceiling connecting the living floor to the kitchen.",
      specs: "Interior Finishing · Granite, Steel & Cove Lighting",
      src: "/images/projects/3.jpeg",
      alt: "Interior living area featuring a black granite staircase with brushed steel railing, backlit textured stone wall niches, warm amber recessed ceiling cove, and dark wood doors",
      orientation: "landscape",
    },
    {
      id: "rooftop-terrace",
      index: "04",
      label: "Evening Terrace",
      title: "Illuminated Rooftop Pavilion",
      detail:
        "Large-format light-toned floor tiles and a crisp minimalist rooftop structure ringed with warm recessed eaves downlights for quiet evening gatherings.",
      specs: "Rooftop Level · Large-Format Tiling & Eaves Lighting",
      src: "/images/projects/4.jpeg",
      alt: "Night-time rooftop terrace with large-format light tiles and a crisp white architectural pavilion illuminated by warm recessed eaves downlights",
      orientation: "landscape",
    },
  ] satisfies ResidenceChapter[],
};

export const elevationStudy = {
  eyebrow: "25'×50' (5 Marla) · Architectural Design",
  title: "Contemporary Three-Storey Residence",
  tag: "25'×50' Elevation Render",
  summary:
    "A three-storey 25'×50' residential design featuring a 12'×15'9\" car porch, fluted charcoal balcony, warm linear LED contour framing, four bedrooms across ground and first floors, and a rooftop mumty pavilion.",
  src: "/images/projects/25x50 for 3d.png",
  alt: "High-resolution 25x50 three-storey contemporary residential architectural elevation render with warm linear LED contour lighting, fluted charcoal balcony, glass railings, and landscaped front",
};

/**
 * Fallback projects list (kept aligned with Neon DB schema and /admin).
 */
export const projects: Project[] = [
  {
    slug: "contemporary-elevation",
    title: "Contemporary Three-Storey Elevation",
    category: "Architectural Design",
    tag: "Architectural Elevation",
    cover: "/images/projects/5-cropped.jpeg",
    coverAlt: elevationStudy.alt,
    summary: elevationStudy.summary,
    featured: true,
  },
  {
    slug: "twilight-stone-facade",
    title: "Residential Exterior — Twilight Approach",
    category: "Exterior",
    tag: "Residential Construction",
    cover: "/images/projects/1.jpeg",
    coverAlt: residenceMonograph.chapters[0].alt,
    summary: residenceMonograph.chapters[0].detail,
    featured: true,
  },
  {
    slug: "angled-facade-perspective",
    title: "Facade Geometry & Vertical Fins",
    category: "Exterior",
    tag: "Custom Home Construction",
    cover: "/images/projects/2.jpeg",
    coverAlt: residenceMonograph.chapters[1].alt,
    summary: residenceMonograph.chapters[1].detail,
    featured: true,
  },
  {
    slug: "night-elevation-lighting",
    title: "Interior Staircase & Cove Detailing",
    category: "Detailing",
    tag: "Interior Finishing",
    cover: "/images/projects/3.jpeg",
    coverAlt: residenceMonograph.chapters[2].alt,
    summary: residenceMonograph.chapters[2].detail,
    featured: true,
  },
  {
    slug: "timber-entrance-detailing",
    title: "Rooftop Pavilion & Evening Terrace",
    category: "Detailing",
    tag: "Exterior & Terrace Finish",
    cover: "/images/projects/4.jpeg",
    coverAlt: residenceMonograph.chapters[3].alt,
    summary: residenceMonograph.chapters[3].detail,
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

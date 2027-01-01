export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "residential-construction",
    title: "Residential House Construction",
    shortTitle: "Residential",
    summary:
      "Complete construction of family homes, from foundations and structure to finishing.",
    description:
      "We take on the full construction of residential houses, managing the site, materials and workmanship so that your home is built properly and to the agreed plan.",
    points: [
      "Grey structure and complete finishing",
      "Site supervision and quality control",
      "Coordinated trades under one team",
      "Clear progress updates at every stage",
    ],
  },
  {
    slug: "custom-homes",
    title: "Custom Home Construction",
    shortTitle: "Custom Homes",
    summary:
      "Homes built around your plot, your family and the way you want to live.",
    description:
      "For clients who want a home that is entirely their own, we build to your specific design and requirements, whether you bring your own drawings or develop them with us.",
    points: [
      "Built to your own or our architectural drawings",
      "Material and finish selection guidance",
      "Attention to detail in every room",
      "One point of contact throughout",
    ],
  },
  {
    slug: "renovation",
    title: "House Renovation",
    shortTitle: "Renovation",
    summary:
      "Renovations, extensions and upgrades that give existing homes a new life.",
    description:
      "From modernising a single floor to reworking an entire house, we plan renovation work carefully to improve layout, comfort and finish while respecting the existing structure.",
    points: [
      "Partial and complete renovations",
      "Extensions and additional floors",
      "Kitchen, bathroom and façade upgrades",
      "Careful planning around existing structure",
    ],
  },
  {
    slug: "interior-design",
    title: "Interior Design",
    shortTitle: "Interiors",
    summary:
      "Considered interiors that balance materials, light and everyday function.",
    description:
      "Our interior design service shapes how a home feels to live in — layouts, materials, lighting and finishes brought together into a coherent, timeless whole.",
    points: [
      "Space planning and layouts",
      "Material, colour and finish palettes",
      "Lighting and ceiling design",
      "Custom joinery and fittings",
    ],
  },
  {
    slug: "architectural-design",
    title: "Architectural Design",
    shortTitle: "Architecture",
    summary:
      "Architectural planning and drawings for homes designed with purpose.",
    description:
      "If you are starting from an empty plot, we can work with you on the architectural design of your home — from initial concept and layout planning through to construction drawings.",
    points: [
      "Concept and layout planning",
      "Elevations and 3D visualisation",
      "Construction-ready drawings",
      "Design developed around your budget and plot",
    ],
  },
];

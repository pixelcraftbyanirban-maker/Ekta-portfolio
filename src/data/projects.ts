export type WorkSegment = "still" | "motion";

export type ProjectGlyph = "square" | "arch" | "triangle" | "diamond" | "circle";

export interface PortfolioProject {
  id: string;
  index: string;
  segment: WorkSegment;
  category: "Logo" | "Poster" | "Branding" | "Motion Graphics";
  title: string;
  subtitle: string;
  role: string;
  year: string;
  tools: string[];
  summary: string;
  deliverables: string[];
  accentColor: string;
  glyph: ProjectGlyph;
  artworkVariant: "logo" | "poster" | "branding" | "motion-kinetic" | "motion-3d";
  coverImage: string;
  coverAlt: string;
  externalUrl: string | null;
  linkLabel: string;
  isLinkPlaceholder?: boolean;
}

export const WORK_SEGMENTS: {
  id: WorkSegment;
  code: string;
  label: string;
  description: string;
}[] = [
  {
    id: "still",
    code: "01",
    label: "Still Graphics",
    description:
      "Logo design, commercial poster compositions, and full brand identity systems—published on Behance.",
  },
  {
    id: "motion",
    code: "02",
    label: "Motion Graphics",
    description:
      "Two promotional motion videos crafted for a bourbon and a perfume brand—exploring rhythm, transitions, and product aesthetics.",
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "still-logo",
    index: "01",
    segment: "still",
    category: "Logo",
    title: "Logo Design & Mockup",
    subtitle: "logo design",
    role: "Logo & Visual Designer",
    year: "2025",
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    summary:
      "Playful illustrated food-brand logotype and circular storefront blade-sign mockup for MR MOMO—combining warm culinary character iconography, bold outlines, and bilingual Bengali script.",
    deliverables: [
      "Custom Mascot Wordmark",
      "Bilingual Type Lockup",
      "Architectural Signage Mockup",
    ],
    accentColor: "#0a2fff",
    glyph: "square",
    artworkVariant: "logo",
    coverImage: "/projects/logo-mockup.jpg",
    coverAlt:
      "Architectural circular storefront blade-sign mockup displaying a geometric yellow and red culinary emblem",
    externalUrl:
      "https://www.behance.net/gallery/225237107/Logo-design-Mockup",
    linkLabel: "View on Behance",
  },
  {
    id: "still-poster",
    index: "02",
    segment: "still",
    category: "Poster",
    title: "Poster Design",
    subtitle: "commercial posters",
    role: "Graphic Designer",
    year: "2026",
    tools: ["Adobe Photoshop"],
    summary:
      "A collection of promotional and advertising posters—ranging from bold sports infrastructure and sneaker product ads to retail and agency visuals—crafted through layered photo manipulation and display typography.",
    deliverables: [
      "Key Visual Photo Composites",
      "Social & Print Advertising Formats",
      "Display Typography Hierarchy",
    ],
    accentColor: "#ff3b14",
    glyph: "arch",
    artworkVariant: "poster",
    coverImage: "/projects/poster-mockup.jpg",
    coverAlt:
      "Overlapping printed graphic design posters resting on a travertine shelf with modernist geometric forms",
    externalUrl: "https://www.behance.net/gallery/260675623/Poster-Design",
    linkLabel: "View on Behance",
  },
  {
    id: "still-branding",
    index: "03",
    segment: "still",
    category: "Branding",
    title: "Mrittika Project",
    subtitle: "branding & identity",
    role: "Brand Identity Designer",
    year: "2026",
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    summary:
      "Rooted in tradition, crafted for today—a complete brand identity for Mrittika, a premium Indian craft and lifestyle label featuring terracotta pot letterforms, lotus emblems, and earthy heritage guidelines.",
    deliverables: [
      "Primary, Secondary & Emblem Logos",
      "Heritage Colour & Typography System",
      "Brand Positioning & Guidelines Deck",
    ],
    accentColor: "#ad531e",
    glyph: "triangle",
    artworkVariant: "branding",
    coverImage: "/projects/mrittika-mockup.jpg",
    coverAlt:
      "Brand identity stationery, hang-tag, linen tote, and ceramic vase flat-lay in heritage brown and terracotta",
    externalUrl: "https://www.behance.net/gallery/260676945/Mrittika-PROJECT",
    linkLabel: "View on Behance",
  },
  {
    id: "motion-01",
    index: "04",
    segment: "motion",
    category: "Motion Graphics",
    title: "Bourbon Brand Promo",
    subtitle: "motion graphics · 01",
    role: "Motion Designer & Editor",
    year: "2026",
    tools: ["Adobe After Effects", "Adobe Premiere Pro"],
    summary:
      "Promotional motion video for a bourbon brand—part of Ekta's Motion Graphics & Video Editing showcase exploring rich product aesthetics, rhythmic cuts, and smooth kinetic transitions.",
    deliverables: [
      "Promotional Video Edit",
      "Product Motion Graphics",
      "Color & Transition Pacing",
    ],
    accentColor: "#ffb703",
    glyph: "diamond",
    artworkVariant: "motion-kinetic",
    coverImage: "/projects/bourbon-mockup.jpg",
    coverAlt:
      "Studio commercial frame of an amber bourbon glass bottle and cut-crystal rocks glass on dark slate",
    externalUrl:
      "https://www.behance.net/gallery/260677107/MOTION-GRAPHICS-AND-VIDEO-EDITING",
    linkLabel: "View on Behance",
  },
  {
    id: "motion-02",
    index: "05",
    segment: "motion",
    category: "Motion Graphics",
    title: "Perfume Brand Promo",
    subtitle: "motion graphics · 02",
    role: "Motion Designer & Editor",
    year: "2026",
    tools: ["Adobe After Effects", "Adobe Premiere Pro"],
    summary:
      "Promotional motion film for a fragrance brand—highlighting bottle silhouette aesthetics, luminous transitions, and expressive visual storytelling crafted in After Effects and Premiere Pro.",
    deliverables: [
      "Fragrance Commercial Edit",
      "Typography & Motion Compositing",
      "Visual Storytelling Sequence",
    ],
    accentColor: "#ff9bea",
    glyph: "circle",
    artworkVariant: "motion-3d",
    coverImage: "/projects/perfume-mockup.jpg",
    coverAlt:
      "Studio commercial frame of a faceted crystal glass perfume flacon with caustic light refractions on dark stone",
    externalUrl:
      "https://www.behance.net/gallery/260677107/MOTION-GRAPHICS-AND-VIDEO-EDITING",
    linkLabel: "View on Behance",
  },
];

export interface EducationEntry {
  institution: string;
  detail: string;
  periodLabel: string;
}

export interface TechnicalSkillGroup {
  category: string;
  tools: string[];
}

export interface DesignPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  tools: string[];
  glyph: "square" | "arch" | "triangle" | "quarter";
  color: string;
}

export interface ProfileData {
  name: string;
  role: string;
  tagline: string;
  portraitImage: string;
  portraitAlt: string;
  location: string;
  cityShort: string;
  timezone: string;
  quote: string;
  introShort: string;
  bioParagraphs: string[];
  education: EducationEntry[];
  technicalSkills: TechnicalSkillGroup[];
  creativeSkills: string[];
  strengths: string[];
  interests: string[];
  pillars: DesignPillar[];
  contact: {
    email: string;
    behanceProfileUrl: string;
    instagramUrl: string | null;
    linkedinUrl: string | null;
  };
}

export const PROFILE: ProfileData = {
  name: "Ekta Sengupta",
  role: "Graphic Designer | Creative Enthusiast",
  tagline: "Graphic Designer & Visual Communicator",
  portraitImage: "/ekta-profile.jpg",
  portraitAlt: "Portrait of graphic designer Ekta Sengupta",
  location: "Kolkata, West Bengal, India",
  cityShort: "Kolkata, India",
  timezone: "Asia/Kolkata",
  quote: "Creativity is my vision, and design is my way of expressing it.",
  introShort:
    "Graphic designer in Kolkata pursuing Multimedia & Graphics at Jadavpur University—crafting visual systems that express ideas with clarity.",
  bioParagraphs: [
    "A passionate and creative individual with a vision for bringing ideas to life through design. Interested in visual communication, graphic design and exploring innovative creative concepts. I believe creativity is not just about making things look beautiful, but also about expressing ideas and creating meaningful experiences.",
    "Alongside my interest in design, I have a passion for baking, which allows me to explore another side of creativity through art, presentation and experimentation.",
  ],
  education: [
    {
      institution: "Jadavpur University",
      detail: "Currently pursuing Multimedia and Graphics.",
      periodLabel: "Current",
    },
    {
      institution: "Baghajatin Balika Vidyalaya",
      detail: "School Education.",
      periodLabel: "Foundation",
    },
  ],
  technicalSkills: [
    {
      category: "Graphic Design & Digital Design",
      tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma"],
    },
    {
      category: "3D Design & Modelling",
      tools: ["Autodesk 3ds Max"],
    },
    {
      category: "Video Editing & Motion Graphics",
      tools: ["Adobe Premiere Pro", "Adobe After Effects"],
    },
  ],
  creativeSkills: [
    "Visual Communication",
    "Creative Concept Development",
    "Layout & Composition",
    "Branding & Identity Design",
    "Digital Design",
    "Creative Visualisation",
    "Typography",
  ],
  strengths: [
    "Creative Thinking",
    "Imagination and Visualisation",
    "Attention to Detail",
    "Passion for Learning",
    "Adaptability",
    "Willingness to Explore New Ideas",
  ],
  interests: [
    "Baking and experimenting with recipes",
    "Exploring creative concepts",
    "Art and visual aesthetics",
    "Learning new design techniques",
  ],
  pillars: [
    {
      id: "identity",
      index: "1/4",
      title: "Brand & Identity Design",
      summary:
        "Logo construction, cohesive visual systems, and thoughtful typography shaped in Adobe Illustrator and Figma so brands feel distinct and memorable.",
      tools: ["Adobe Illustrator", "Figma", "Typography"],
      glyph: "square",
      color: "#0a2fff",
    },
    {
      id: "communication",
      index: "2/4",
      title: "Visual Communication & Posters",
      summary:
        "Expressive layout and composition combining illustration, hierarchy, and color storytelling—designed to hold attention and communicate an idea at a glance.",
      tools: ["Adobe Photoshop", "Layout & Composition", "Concept Development"],
      glyph: "arch",
      color: "#ff3b14",
    },
    {
      id: "motion",
      index: "3/4",
      title: "Motion Graphics & 3D",
      summary:
        "Rhythmic kinetic typography, title sequences, and dimensional modelling crafted across Adobe After Effects, Premiere Pro, and Autodesk 3ds Max.",
      tools: ["Adobe After Effects", "Adobe Premiere Pro", "Autodesk 3ds Max"],
      glyph: "triangle",
      color: "#ffb703",
    },
    {
      id: "craft",
      index: "4/4",
      title: "Culinary Art & Experimentation",
      summary:
        "Beyond the screen, baking fuels my sense of texture, plating composition, patience, and playful experimentation with forms and color.",
      tools: ["Baking", "Presentation", "Visual Aesthetics"],
      glyph: "quarter",
      color: "#ff9bea",
    },
  ],
  contact: {
    // Update with Ekta's direct email when ready
    email: "ekta.sengupta.design@gmail.com",
    behanceProfileUrl: "https://www.behance.net/ektasengupta",
    instagramUrl: null,
    linkedinUrl: null,
  },
};

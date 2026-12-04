export interface Project {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  image?: string;
  status?: string;
  github?: string;
  live?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "PackIntel — AI-Powered Compliance Scanner",
    category: "AI / ML",
    featured: true,
    description:
      "An AI-powered platform that scans packaged product labels and identifies potential Legal Metrology violations using OCR-based text extraction, automated compliance validation and Gemini-powered analysis. Selected among the Top 45 teams in the SIH Internal Hackathon 2026.",
    technologies: [
      "Python",
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Supabase",
      "Tesseract OCR",
      "Gemini API",
    ],
    image: "/projects/PackIntel AI Compliance Scanner.png",
  },
  {
    name: "MoTA Scholarship Portal – Scholarship Management System",
    category: "AI / ML",
    featured: true,
    description:
      "A scholarship management platform for student profiles, scholarship applications and eligibility assessment, with OCR-based document text extraction, AI-assisted document processing and database-driven application workflows.",
    technologies: [
      "Python",
      "Supabase",
      "Tesseract OCR",
      "Gemini API",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    image: "/projects/MoTA Scholarship Portal_ Education for Progress.png",
  },
  {
    name: "Waste-2-Wonder – Waste Management Platform",
    category: "AI / ML",
    featured: true,
    description:
      "A waste management platform promoting recycling, sustainable disposal and responsible waste practices, with backend services, cloud image storage and AI-powered functionality.",
    technologies: [
      "Python",
      "Flask",
      "Supabase",
      "Cloudinary",
      "Groq API",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    image: "/projects/project_1_photo.png",
  },
  {
    name: "G.A. Palve & Company – Professional Business Website",
    category: "Web",
    featured: true,
    status: "Independent Client Project",
    description:
      "An independent client project: a responsive business website with services, projects, gallery, about and contact sections, integrated with WhatsApp, Google Maps and forms. Includes SEO optimization, sitemap, metadata, Open Graph and structured data, deployed with a custom domain and search engine indexing.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Git",
      "Vercel",
    ],
    live: "https://www.gapalveandcompany.com/",
    image: "/projects/G.A. Palve & Company Brand Showcase.png",
  },
  {
    name: "Villagers Farm – Digital Business Management System",
    category: "Web",
    featured: true,
    status: "In Progress",
    description:
      "An in-progress digital business management system for an edible oil manufacturing business, including a customer-facing website, an admin dashboard for products and records, offline sales management, inventory tracking and planned bilingual support.",
    technologies: ["React", "Vite", "Supabase"],
    image: "/projects/Villagers Farm Digital Showcase.png",
  },
  {
    name: "Power BI Analytics Dashboard",
    category: "Data",
    description:
      "An interactive Power BI dashboard built during data analytics training to process datasets and turn them into clear, decision-ready business insights.",
    technologies: ["Power BI", "DAX", "Data Visualization"],
    image: "/projects/project_2_photo.png",
  },
  {
    name: "Mobile Phone Price Prediction",
    category: "Machine Learning",
    description:
      "A machine learning project exploring product features and data analysis to predict mobile phone prices.",
    technologies: ["Python", "Scikit-learn", "EDA"],
    image: "/projects/Mobile Price Prediction Insights.png",
  },
];

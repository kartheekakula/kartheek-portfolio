export interface ProjectCaseStudy {
  role: string;
  year: string;
  status: string;
  summary: string;
  what: string;
  how: string;
}

export interface Project {
  id: string;
  numeral: string;
  slug: string;
  title: string;
  category: string;
  badge?: string;
  status?: string;
  comingSoon?: boolean;
  year: string;
  description: string;
  tags: string[];
  previewImage: string;
  caseStudy?: ProjectCaseStudy;
}

export interface SkillCategory {
  numeral: string;
  category: string;
  description: string;
  items: string[];
}

export interface Experience {
  role: string;
  org?: string;
  place?: string;
  period: string;
  tags?: string[];
  bullets: string[];
}

export interface Education {
  institution: string;
  program: string;
  period: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
}

export interface Photo {
  id: string;
  title: string;
  caption?: string;
  camera?: string;
  location?: string;
  year?: string;
  src: string;
  aspectClass: string;
}

export interface Film {
  id: string;
  title: string;
  year?: string;
  role?: string;
  duration?: string;
  summary?: string;
  youtubeId: string;
  thumbnail: string;
  aspect?: string;
}

export interface PortfolioContent {
  name: string;
  headerTagline: string;
  email: string;
  heroStatement: string;
  aboutText: string;
  contactLine: {
    line1: string;
    line2: string;
  };
  experienceClosingNote?: string;
  educationNote?: string;
  projects: Project[];
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  socials: SocialLink[];
  photos: Photo[];
  films: Film[];
}

export const content: PortfolioContent = {
  name: "Kartheek",
  headerTagline: "//BUILDING AND CREATING",
  email: "kartheekav29@gmail.com",
  heroStatement:
    "I'm Kartheek Akula, a builder based in India. I come from the intersection of tech and creativity, bringing my creative vision and technical capabilities to the table.",
  aboutText:
    "I'm Kartheek, a builder based in India, currently working on Arkee, a platform where filmmakers share short films and collaborate by craft. I'm a CS undergrad with a strong focus on building fast, functional, and genuinely useful products. I've interned at Alfaleus, led the entrepreneurship club, and done freelance video editing. I'm a curious mind with a weird fascination for building things better and turning rough sketches into clean, working products.",
  contactLine: {
    line1: "Got an idea?",
    line2: "Let's make it real.",
  },

  projects: [
    {
      id: "edge-ocr",
      numeral: "01",
      slug: "edge-ocr",
      title: "Edge-OCR Bus Route Identifier",
      category: "Embedded · Computer Vision · Accessibility",
      year: "2025",
      description:
        "A low-cost wearable that reads bus route numbers and announces them through audio and touch for visually impaired commuters.",
      tags: ["Raspberry Pi", "Python", "OCR", "Edge AI"],
      previewImage: "/images/projects/edge-ocr.jpg",
      caseStudy: {
        role: "Hardware & Edge ML Lead",
        year: "2025",
        status: "Prototype Tested",
        summary:
          "A low-cost wearable that reads bus route numbers and announces them through audio and touch for visually impaired commuters.",
        what: "A wearable device mounted with a camera and Raspberry Pi Zero 2 W that recognizes municipal bus route numbers in real time, communicating approaching transit info without requiring smartphones or network connectivity.",
        how: "An adaptive on-device vision pipeline runs optical character recognition directly on-chip, triggering high-contrast voice feedback paired with haptic vibration pulses confirming route detection.",
      },
    },
    {
      id: "arkee",
      numeral: "02",
      slug: "arkee",
      title: "Arkee",
      category: "Founder Project",
      status: "In Progress",
      year: "2026",
      description:
        "A platform where filmmakers share short films, build portfolio profiles, and collaborate by craft.",
      tags: ["Product", "Filmmaking", "Web"],
      previewImage: "/images/projects/arkee.jpg",
      caseStudy: {
        role: "Founder",
        year: "2026",
        status: "In Progress",
        summary:
          "A community and discovery platform for independent filmmakers.",
        what: "A focused space for directors, cinematographers, and editors to showcase their work and connect for productions.",
        how: "Currently developing the core platform architecture and validating the workflow directly with filmmakers.",
      },
    },
    // Placeholder entry for slot 03 — Kartheek will replace this with real project details later.
    {
      id: "project-tbd",
      numeral: "03",
      slug: "tbd",
      title: "TBD",
      category: "Upcoming · Exploration",
      status: "Coming Soon",
      comingSoon: true,
      year: "2026",
      description:
        "A new build currently in the works. Architecture notes, technical breakdown, and full case study will live here once shipped.",
      tags: ["In Exploration", "Coming Soon"],
      previewImage: "/images/projects/arkee.jpg",
    },
  ],

  skills: [
    {
      numeral: "01",
      category: "Languages",
      description:
        "Core languages I use to write backend logic, web interfaces, and scripts.",
      items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
    },
    {
      numeral: "02",
      category: "Frontend",
      description:
        "Tools I rely on to build responsive interfaces and smooth, intentional motion.",
      items: ["React", "Next.js", "Tailwind CSS", "GSAP"],
    },
    {
      numeral: "03",
      category: "Backend & Data",
      description:
        "APIs, servers, and databases that keep application data structured and fast.",
      items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB"],
    },
    {
      numeral: "04",
      category: "Embedded & Vision",
      description:
        "Hardware and on-device vision pipelines built to process real-world inputs.",
      items: ["Raspberry Pi", "OCR", "Computer Vision", "Edge AI"],
    },
    {
      numeral: "05",
      category: "Tools",
      description:
        "Version control, design, and deployment tools I use to ship every project.",
      items: ["Git", "GitHub", "Vercel", "Figma"],
    },
    {
      numeral: "06",
      category: "Creative",
      description:
        "Editing, color grading, and narrative pacing drawn from filmmaking and freelance work.",
      items: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Storytelling"],
    },
  ],

  experience: [
    {
      role: "Founder",
      org: "Arkee",
      period: "2026",
      tags: ["Startup", "Product"],
      bullets: [
        "Developing the core platform architecture and validating the workflow directly with filmmakers.",
      ],
    },
    {
      role: "Product Analyst",
      org: "Alfaleus Technology, Hyderabad",
      period: "June 2026",
      tags: ["Product", "Sales", "Design"],
      bullets: [
        "Brought in 5-6 clients in one month.",
        "Gave design input on an unreleased hardware product.",
        "Edited product demo videos.",
      ],
    },
    {
      role: "Community Manager",
      org: "Entrepreneurship Club, VIT-AP",
      period: "2025 to 2026",
      tags: ["Community", "Events"],
      bullets: [
        "Co-organized Eureka, a college businessathon.",
        "Ran a game night for the Discord community.",
        "Reached the National Entrepreneurship Challenge finals at IIT Bombay.",
      ],
    },
    {
      role: "Freelance Video Editor",
      period: "2025 to 2026",
      tags: ["Editing", "Storytelling"],
      bullets: [
        "Edited a short film sequence used in a demo film to fundraise for a feature.",
        "Edited YouTube content that reached 5,000 views per video.",
        "Delivered content for 3-4 creators.",
      ],
    },
    {
      role: "Content Creator",
      period: "2024 to 2026",
      tags: ["Short-form", "Micro-films"],
      bullets: [
        "Short-form videos reaching 10K to 25K views.",
        "Made one-minute micro-films.",
        "Focused on storytelling over follower count.",
      ],
    },
  ],

  educationNote: "VIT-AP University, B.Tech Computer Science, 2024 to 2028",

  education: [
    {
      institution: "VIT-AP University",
      program: "B.Tech Computer Science",
      period: "2024 to 2028",
    },
  ],

  socials: [
    {
      platform: "GitHub",
      label: "GitHub",
      href: "https://github.com/kartheekakula",
    },
    {
      platform: "LinkedIn",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kartheek-akula-648082322",
    },
    {
      platform: "Instagram",
      label: "Instagram",
      href: "https://www.instagram.com/kartheekakulaa",
    },
    {
      platform: "Email",
      label: "Email",
      href: "mailto:kartheekav29@gmail.com",
    },
  ],

  photos: [
    {
      id: "photo-01",
      title: "Tokyo Dawn",
      src: "/images/photos/tokyo-dawn.jpg",
      aspectClass: "aspect-[4/5]",
    },
    {
      id: "photo-02",
      title: "Barbican Geometry",
      src: "/images/photos/barbican.jpg",
      aspectClass: "aspect-[16/9]",
    },
    {
      id: "photo-03",
      title: "Amaravati Grid",
      src: "/images/photos/amaravati-grid.jpg",
      aspectClass: "aspect-[3/4]",
    },
    {
      id: "photo-04",
      title: "Kyoto Eaves",
      src: "/images/photos/kyoto-eaves.jpg",
      aspectClass: "aspect-[1/1]",
    },
    {
      id: "photo-05",
      title: "Metro Car",
      src: "/images/photos/metro-car.jpg",
      aspectClass: "aspect-[16/9]",
    },
    {
      id: "photo-06",
      title: "Concrete Light",
      src: "/images/photos/concrete-light.jpg",
      aspectClass: "aspect-[4/5]",
    },
  ],

  films: [
    {
      id: "film-01",
      title: "Quiet Geometry",
      youtubeId: "L_LUpnjgPso",
      thumbnail: "/images/films/quiet-geometry.jpg",
    },
    {
      id: "film-02",
      title: "Machinery in Silence",
      youtubeId: "jNQXAC9IVRw",
      thumbnail: "/images/films/machinery-in-silence.jpg",
    },
    {
      id: "film-03",
      title: "Night Drift",
      youtubeId: "dQw4w9WgXcQ",
      thumbnail: "/images/films/night-drift.jpg",
    },
    {
      id: "film-04",
      title: "Shinjuku Study",
      youtubeId: "kJQP7kiw5Fk",
      thumbnail: "/images/films/shinjuku.jpg",
    },
  ],
};

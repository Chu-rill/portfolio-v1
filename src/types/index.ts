export interface Profile {
  name: string;
  role: string;
  location: string;
  tagline: string;
  bio: string;
  email: string;
  phone?: string;
  yearsExperience: number;
  image?: string;
  /** Full-size portrait for link previews (og:image); `image` is the small on-page copy. */
  shareImage?: string;
  resume?: string;
  socials: {
    github?: string;
    linkedin?: string;
    x?: string;
    discord?: string;
    website?: string;
  };
}

export interface ProjectImage {
  src: string;
  /** What the screenshot shows, for screen readers. */
  alt: string;
  /** Optional short line shown under the image. */
  caption?: string;
  /** Pixel size of the file, so the page reserves the right space before it loads. */
  width?: number;
  height?: number;
}

export interface ProjectSpec {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  /** One line on what the project shows about the backend work, built from existing claims. */
  summary?: string;
  enhancedDetails?: string;
  /** Details shown under the project, in the owner's own words. */
  highlights?: string[];
  /** Screenshots shown with the project, first one largest. Any number works. */
  images?: ProjectImage[];
  /** Figures shown as spec rows, each one stated elsewhere in this project's data. */
  specs?: ProjectSpec[];
  tags: string[];
  image?: string;
  links: {
    demo?: string;
    github?: string;
    live?: string;
  };
  featured: boolean;
  status: "completed" | "in-progress" | "planned";
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location?: string;
  type:
    | "full-time"
    | "part-time"
    | "contract"
    | "internship"
    | "freelance"
    | "volunteer"
    | "student competition";
  startDate: string;
  endDate?: string; // null means current position
  current: boolean;
  highlights: string[];
  /** Programme or competition the role belonged to, when it isn't the company. */
  program?: string;
  /** One-line version, used where the role is listed under "Earlier". */
  summary?: string;
  technologies?: string[];
  companyUrl?: string;
}

export interface Skill {
  name: string;
  category: "database" | "tools" | "languages" | "frameworks";
  level: number; // 1-100
  icon?: string;
  color?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
  subject?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  color?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description: string;
  skills?: string[];
  logo?: string;
  featured: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  cover?: string;
  /** What the cover shows, for screen readers. Leave out for a purely decorative cover. */
  coverAlt?: string;
  /** Intrinsic cover size, so the page reserves its space before it loads. */
  coverWidth?: number;
  coverHeight?: number;
  draft: boolean;
  readingTime: number; // minutes
  content: string; // markdown body without frontmatter
}

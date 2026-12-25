// The text, links and files that lab admins edit in the dashboard. scripts/fetch-directory.mjs
// writes site.json before a build. Only import this in server components, and pass what is
// needed to client components: otherwise every visitor downloads all of it.
import data from "@/content/site.json";

export interface OutreachEvent {
  title: string;
  date: string;
  location: string;
  age: string;
  students: string;
  image: string;
  description: string;
}

export interface Publication {
  title: string;
  authors: string;
  year: number;
  types: string[];
  venue: string;
  date: string;
  document: string;
  image: string;
}

export interface SoftwareLink {
  label: string;
  link: string;
  icon: string[]; // "github" or "gitlab"
}

export interface Software {
  title: string;
  subtitle: string;
  image: string;
  version: string;
  license: string;
  licenseLink: string;
  description: string; // one point per line
  binaries: SoftwareLink[];
  source: SoftwareLink[];
  documentation: SoftwareLink[];
  research: SoftwareLink[];
}

export interface Partner {
  name: string;
  description: string;
  image: string;
  link: string;
}

export interface Milestone {
  date: string;
  title: string;
  text: string; // see app/components/RichText.tsx
  video: string;
}

export interface Hero {
  title: string;
  buttonText: string;
  buttonLink: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Step {
  title: string;
  text: string;
}

interface Page {
  intro: string;
}

interface SiteContent {
  outreachPage: Page;
  outreach: OutreachEvent[];
  publicationsPage: Page;
  publications: Publication[];
  softwarePage: Page;
  software: Software[];
  partnersPage: Page;
  partners: Partner[];
  historyPage: Page;
  history: Milestone[];
  apply: { link: string };
  homeHero: Hero;
  homeMission: { title: string; updated: string; mission: string; vision: string };
  homeAbout: { title: string; text: string };
  homeStats: { stats: Stat[] };
  homeCubesat: { title: string; text: string };
  homeAnatomy: { title: string; steps: Step[] };
  homeJoin: { title: string; text: string; buttonText: string };
}

export const content = data as unknown as SiteContent;

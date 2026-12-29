export const projectFilters = ["All", "Apps", "Games", "AI & systems"] as const;
export type ProjectFilter = (typeof projectFilters)[number];

type Project = {
  title: string;
  description: string;
  categories: Exclude<ProjectFilter, "All">[];
  stack: string[];
  cover: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "CityMind",
    description:
      "A 3D city simulation that plans roads, positions ambulances and reroutes them around floods.",
    categories: ["AI & systems", "Apps"],
    stack: ["Python", "React", "Three.js"],
    cover: "citymind",
    repo: "citymind-ai-simulation",
  },
  {
    title: "Chrono Rift",
    description:
      "A tactical RPG where three processes share memory and a stamina scheduler decides who acts next.",
    categories: ["AI & systems", "Games"],
    stack: ["C++", "POSIX", "Docker"],
    cover: "chrono",
    repo: "chrono-rift-os",
  },
  {
    title: "QuickHire",
    description:
      "A desktop marketplace for local gigs, from posting a job and choosing a worker to settling the invoice.",
    categories: ["Apps"],
    stack: ["Java", "JavaFX", "SQL Server"],
    cover: "quickhire",
    repo: "quickhire-job-platform",
  },
  {
    title: "IvorPaine Hospital",
    description:
      "A hospital dashboard that tracks admissions, ward occupancy and the staff assigned to each patient.",
    categories: ["Apps"],
    stack: ["PHP", "SQL Server"],
    cover: "hospital",
    repo: "ivorpaine-hospital-management-system",
  },
  {
    title: "Super Mario Bros.",
    description:
      "Four levels of platforming in the Windows console, with collision detection and a final boss fight in assembly.",
    categories: ["Games", "AI & systems"],
    stack: ["x86 Assembly", "Irvine32"],
    cover: "mario",
    repo: "mario-bros-x86-assembly",
  },
  {
    title: "Buzz Bomber",
    description:
      "An arcade shooter where every bee that reaches the ground grows flowers that box the player in.",
    categories: ["Games"],
    stack: ["C++", "SFML"],
    cover: "buzz",
    repo: "buzz-bomber-arcade",
  },
  {
    title: "Sonic Classic Heroes",
    description:
      "A 2D platformer that brings movement physics, character animation and sound together in C++.",
    categories: ["Games"],
    stack: ["C++", "2D physics"],
    cover: "sonic",
  },
  {
    title: "Personal portfolio",
    description:
      "The site you’re browsing, with a filterable project gallery, responsive layouts and light and dark themes.",
    categories: ["Apps"],
    stack: ["Next.js", "TypeScript"],
    cover: "portfolio",
    repo: "saad-portfolio",
  },
];

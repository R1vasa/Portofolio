import projectsData from "@/data/projects.json";

export type ProjectCategory = "web" | "ui" | "mobile";

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  techStack: string[];
  images: string[];
  caseStudy: {
    problem: string;
    solution: string;
    result: string;
  };
  links: {
    demo?: string;
    prototype?: string;
    repo?: string;
  };
  date: string;
};

export const projects = projectsData as Project[];

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web App" },
  { id: "ui", label: "UI Design" },
  { id: "mobile", label: "Mobile UI" },
];

export function getCategoryLabel(category: ProjectCategory) {
  return projectCategories.find((item) => item.id === category)?.label ?? category;
}

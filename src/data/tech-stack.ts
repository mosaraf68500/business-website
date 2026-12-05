import { techIcons } from "@/data/tech-icons";

export interface TechItem {
  name: string;
  icon: string;
}

/** Technologies shown in the "Our Tech Stack" marquee (home + about pages). */
export const techStack: TechItem[] = [
  { name: "React", icon: techIcons.react },
  { name: "Next.js", icon: techIcons.nextjs },
  { name: "TypeScript", icon: techIcons.typescript },
  { name: "Node.js", icon: techIcons.nodejs },
  { name: "Python", icon: techIcons.python },
  { name: "Tailwind CSS", icon: techIcons.tailwind },
  { name: "Figma", icon: techIcons.figma },
  { name: "Docker", icon: "/images/tech/docker.svg" },
  { name: "AWS", icon: techIcons.aws },
  { name: "PostgreSQL", icon: "/images/tech/postgresql.svg" },
  { name: "MongoDB", icon: "/images/tech/mongodb.svg" },
  { name: "Firebase", icon: techIcons.firebase },
  { name: "GraphQL", icon: techIcons.graphql },
  { name: "Photoshop", icon: techIcons.photoshop },
  { name: "Premiere Pro", icon: techIcons.premierePro },
  { name: "WordPress", icon: "/images/tech/wordpress.svg" },
];

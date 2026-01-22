import { SiNextdotjs } from "react-icons/si";
import { ReactRouterDomIcon } from "@/components/icons";
import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

// Languages
import HtmlSvg from "@/public/icons/html.svg";
import CsssSvg from "@/public/icons/css.svg";
import JavascriptSvg from "@/public/icons/javascript.svg";
import TypescriptSvg from "@/public/icons/typescript.svg";
import PHPSvg from "@/public/icons/php-logo.svg";


// Libraries
import ReactjsSvg from "@/public/icons/reactjs.svg";
import TailwindcssSvg from "@/public/icons/tailwindcss.svg";
import ViteSvg from "@/public/icons/vite.svg";
import laravelSvg from "@/public/icons/Laravel-Logo.wine.svg";

// Backend
import NodejsSvg from "@/public/icons/nodejs.svg";

// Database
import MongoDBSvg from "@/public/icons/mongodb.svg";
import PostgressSvg from "@/public/icons/postgresql.svg";

// Tools
import GitSvg from "@/public/icons/git.svg";
import PostmanSvg from "@/public/icons/postman.svg";

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Languages",
    skills: [
      { name: "HTML", icon: HtmlSvg },
      { name: "CSS", icon: CsssSvg },
      { name: "Javascript", icon: JavascriptSvg },
      { name: "Typescript", icon: TypescriptSvg },
      { name: "PHP", icon: PHPSvg }
    ],
  },
  {
    sectionName: "Libraries and Frameworks",
    skills: [
      { name: "Reactjs", icon: ReactjsSvg },
      { name: "Nextjs", icon: SiNextdotjs },
      { name: "React Router Dom", icon: ReactRouterDomIcon },
      { name: "Tailwindcss", icon: TailwindcssSvg },
      { name: "Vite", icon: ViteSvg },
      { name: "Laravel", icon: laravelSvg },
    ],
  },
  {
    sectionName: "Backend",
    skills: [{ name: "Nodejs", icon: NodejsSvg }],
  },
  {
    sectionName: "Databases and ORMs",
    skills: [
      { name: "MongoDB", icon: MongoDBSvg },
      { name: "Laragon", icon: PostgressSvg },
    ],
  },
  {
    sectionName: "Tools and Technologies",
    skills: [
      { name: "GitHub", icon: GitSvg },
      { name: "Vercel", icon: PostmanSvg },
      
    ],
  },
];

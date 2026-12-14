import type { IconType } from "react-icons";
import {
  FaCode,
  FaJs,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGithub,
  FaLinux,
  FaBrain,
  FaEye,
  FaMicrochip,
  FaNetworkWired,
} from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiTypescript,
  SiAssemblyscript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiRos,
  SiRedux,
  SiPytorch,
  SiScikitlearn,
  SiOpencv,
  SiNumpy,
  SiPandas,
  SiFlask,
  SiRedis,
  SiSupabase,
  SiNestjs,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { VscTerminalBash } from "react-icons/vsc";

export type SkillNode = {
  name: string;
  icon?: IconType;
  children?: SkillNode[];
  color?: string;
};

export const skillsTreeData: SkillNode = {
  name: "Skills",
  color: "#ffffff",
  children: [
    {
      name: "AI, ML & Vision",
      color: "#d2ff00",
      children: [
        { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
        { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
        { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
        { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
        { name: "Pandas", icon: SiPandas, color: "#8C6BB1" },
        { name: "Computer Vision", icon: FaEye, color: "#00D4FF" },
        { name: "RAG & Vector Search", icon: FaBrain, color: "#A855F7" },
        { name: "Agentic AI", icon: FaNetworkWired, color: "#22C55E" },
      ],
    },
    {
      name: "Languages",
      color: "#8ca83d",
      children: [
        { name: "Python", icon: FaPython, color: "#3776AB" },
        { name: "C", icon: SiC, color: "#a8b9cc" },
        { name: "C++", icon: SiCplusplus, color: "#00599C" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
        { name: "VHDL", icon: FaMicrochip, color: "#FF6600" },
        { name: "ARM Assembly", icon: SiAssemblyscript, color: "#3070b3" },
        { name: "C#", icon: TbBrandCSharp, color: "#239120" },
        { name: "Bash", icon: VscTerminalBash, color: "#4EAA25" },
      ],
    },
    {
      name: "Systems & Architecture",
      color: "#9b56bf",
      children: [
        { name: "OS & Concurrency", icon: FaLinux, color: "#FCC624" },
        { name: "Computer Arch", icon: FaMicrochip, color: "#FF9500" },
        { name: "Docker", icon: FaDocker, color: "#2496ED" },
        { name: "ROS", icon: SiRos, color: "#689F63" },
        { name: "Git / GitHub", icon: FaGithub, color: "#F05032" },
      ],
    },
    {
      name: "Backend & Data",
      color: "#bf5656",
      children: [
        { name: "Flask", icon: SiFlask, color: "#E2E0D4" },
        { name: "Node.js", icon: FaNodeJs, color: "#339933" },
        { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
        { name: "Express.js", icon: SiExpress, color: "#E2E0D4" },
        { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
        { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
        { name: "Redis", icon: SiRedis, color: "#DC382D" },
        { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      ],
    },
    {
      name: "Frontend",
      color: "#4ab5bd",
      children: [
        { name: "React", icon: FaReact, color: "#61DAFB" },
        { name: "Next.js", icon: SiNextdotjs, color: "#E2E0D4" },
        { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
        { name: "Redux", icon: SiRedux, color: "#764ABC" },
        { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
        { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
        { name: "REST APIs", icon: FaCode, color: "#3399FC" },
      ],
    },
  ],
};

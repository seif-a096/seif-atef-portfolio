import type { IconType } from "react-icons";
import {
  FaReact,
  FaDocker,
  FaPython,
  FaEye,
  FaBrain,
  FaMicrochip,
  FaGamepad,
} from "react-icons/fa";
import {
  SiTypescript,
  SiPostgresql,
  SiRedis,
  SiNestjs,
  SiTailwindcss,
  SiNextdotjs,
  SiSupabase,
  SiCplusplus,
  SiVercel,
  SiPytorch,
  SiOpencv,
  SiScikitlearn,
  SiNumpy,
  SiPandas,
  SiFlask,
  SiLua,
} from "react-icons/si";
import { VscTerminalBash } from "react-icons/vsc";
import { BsDatabaseFillDown } from "react-icons/bs";

export type Project = {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  techStack: { name: string; icon: IconType; color: string }[];
  githubUrl: string;
  liveUrl?: string;
  placeholderColor?: string;
};

export const projectsData: Project[] = [
  {
    id: "classical-cv-sign-detection",
    category: "AI // CV",
    title: "Classical CV Sign Detection",
    description:
      "Structured classical computer-vision pipeline for traffic-sign detection and classification: Laplacian blur diagnostics, glare/illumination handling, localization, conditional enhancement, and feature extraction—achieving 98.05% (1,706/1,740) on held-out evaluation.",
    image: "/images/cv-sign-detection.jpg",
    placeholderColor: "linear-gradient(135deg, #0f766e, #115e59)",
    techStack: [
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
      { name: "Computer Vision", icon: FaEye, color: "#00D4FF" },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
    ],
    githubUrl: "https://github.com/seif-a096/Classical_CV_Sign_Detection",
  },
  {
    id: "sammili-bigram-lm",
    category: "DL // NLP",
    title: "Sammili — Arabic Bigram LM",
    description:
      "Character-level bigram language model trained on ~44,000 Egyptian Arabic names, bridging statistical probability and deep learning by comparing an exact count-based baseline against a single-layer neural network trained via gradient descent.",
    image: "/images/sammili.jpg",
    placeholderColor: "linear-gradient(135deg, #6d28d9, #4c1d95)",
    techStack: [
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { name: "Language Model", icon: FaBrain, color: "#A855F7" },
    ],
    githubUrl: "https://github.com/seif-a096/Sammili",
  },
  {
    id: "micrograd-from-scratch",
    category: "DL // CORE",
    title: "Micrograd from Scratch",
    description:
      "From-scratch reverse-mode automatic differentiation engine and MLP neural network in Python. Implements a dynamic computation graph, topological backpropagation, gradient accumulation, and numerical gradient validation against PyTorch.",
    image: "/images/micrograd.jpg",
    placeholderColor: "linear-gradient(135deg, #b91c1c, #7f1d1d)",
    techStack: [
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
    ],
    githubUrl: "https://github.com/seif-a096/micrograd-from-scratch",
  },
  {
    id: "car-price-eda",
    category: "DS // EDA",
    title: "Car Price Predictor EDA",
    description:
      "In-depth exploratory data analysis and statistical hypothesis testing on the 1985 Automobile Dataset—applying Pearson correlation, Chi-square tests of independence, feature selection, and baseline regression modelling.",
    image: "/images/car-eda.jpg",
    placeholderColor: "linear-gradient(135deg, #0369a1, #0c4a6e)",
    techStack: [
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "Pandas", icon: SiPandas, color: "#8C6BB1" },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
    ],
    githubUrl: "https://github.com/seif-a096/car-price-predictor-eda",
  },
  {
    id: "octopi-ml-api",
    category: "ML // API",
    title: "Octopi ML Inference API",
    description:
      "Dockerized Flask REST service hosting a scikit-learn model trained on 500+ software projects to predict development effort in person-hours, decoupling model inference from client applications.",
    image: "/images/octopi-ml.jpg",
    placeholderColor: "linear-gradient(135deg, #b91c1c, #991b1b)",
    techStack: [
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "Flask", icon: SiFlask, color: "#ffffff" },
      { name: "Scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "Docker", icon: FaDocker, color: "#2496ED" },
    ],
    githubUrl: "https://github.com/seif-a096/Octopi_model_api",
  },
  {
    id: "vg-dijkstra-navigator",
    category: "AI // NAV",
    title: "VG-Dijkstra Path Planner",
    description:
      "Continuous 2D collision-free path planner using visibility graphs and Dijkstra's shortest-path algorithm around circular obstacles, implemented in C++ with an interactive Python/Pygame visualizer.",
    image: "/images/vg-dijkstra.jpg",
    placeholderColor: "linear-gradient(135deg, #15803d, #14532d)",
    techStack: [
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "Algorithms", icon: FaBrain, color: "#22C55E" },
    ],
    githubUrl:
      "https://github.com/seif-a096/Path-Planning-algorithm-VG-Dijkstra-",
  },
  {
    id: "vhdl-processor",
    category: "SYS // HW",
    title: "Von-Neumann Pipelined Processor",
    description:
      "32-bit Von-Neumann 5-stage pipelined processor modeled in VHDL with hazard detection, forwarding unit, and dynamic branch prediction.",
    image: "/images/vhdl.jpg",
    placeholderColor: "linear-gradient(135deg, #065f46, #064e3b)",
    techStack: [
      { name: "VHDL", icon: FaMicrochip, color: "#FF6600" },
      { name: "Computer Arch", icon: VscTerminalBash, color: "#a8b9cc" },
    ],
    githubUrl:
      "https://github.com/seif-a096/VHDL-Von-Neumann-Pipelined-Processor",
  },
  {
    id: "bitboy",
    category: "SYS // EMB",
    title: "BitBoy Handheld Console",
    description:
      "Custom retro handheld gaming console powered by an STM32 MCU, packed with 7 classic games programmed in bare-metal ARM Assembly.",
    image: "/images/bitboy.jpg",
    placeholderColor: "linear-gradient(135deg, #ea580c, #c2410c)",
    techStack: [
      { name: "ARM Assembly", icon: FaMicrochip, color: "#3070b3" },
      { name: "STM32", icon: VscTerminalBash, color: "#00599C" },
    ],
    githubUrl: "https://github.com/Ali-Said1/Bitboy",
  },
  {
    id: "prodexa-frontend",
    category: "WEB // UI",
    title: "Prodexa Platform (Frontend)",
    description:
      "Team-built modular React + TypeScript collaboration platform featuring community workflows, freelance marketplace, task management, real-time Socket.IO chat, and analytics.",
    image: "/images/prodexa-front.jpg",
    placeholderColor: "linear-gradient(135deg, #1f2937, #111827)",
    techStack: [
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
    ],
    githubUrl: "https://github.com/seif-a096/Prodexa_FrontEnd",
    liveUrl: "https://prodexa-platform.vercel.app/",
  },
  {
    id: "prodexa-backend",
    category: "WEB // API",
    title: "Prodexa Backend",
    description:
      "Backend architecture orchestrating real-time interactions, authentication, WebSockets, and community management logic.",
    image: "/images/prodexa-back.jpg",
    placeholderColor: "linear-gradient(135deg, #4b5563, #1f2937)",
    techStack: [
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Redis", icon: SiRedis, color: "#DC382D" },
    ],
    githubUrl: "https://github.com/seif-a096/Prodexa_Backend",
  },
  {
    id: "wild-oasis-react",
    category: "WEB // APP",
    title: "The Wild Oasis Dashboard",
    description:
      "Hotel management dashboard built with React 18, TanStack Query, Recharts, and Supabase—supporting CRUD workflows, booking analytics, and dark/light themes.",
    image: "/images/wild-oasis.jpg",
    placeholderColor: "linear-gradient(135deg, #1e40af, #1e3a8a)",
    techStack: [
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      { name: "Vite", icon: SiVercel, color: "#646CFF" },
    ],
    githubUrl: "https://github.com/seif-a096/the-wild-oasis",
    liveUrl: "https://the-wild-oasis-pearl-six.vercel.app/",
  },
  {
    id: "wild-oasis-next",
    category: "WEB // SSR",
    title: "The Wild Oasis (Next.js)",
    description:
      "Luxury cabin booking web application featuring interactive date selection, reservations, and SSR performance on the Next.js App Router.",
    image: "/images/wild-oasis-next.jpg",
    placeholderColor: "linear-gradient(135deg, #0f172a, #020617)",
    techStack: [
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "React", icon: FaReact, color: "#61DAFB" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
    ],
    githubUrl: "https://github.com/seif-a096/the-wild-oasis-next",
    liveUrl: "https://the-wild-oasis-next-mocha.vercel.app/",
  },
  {
    id: "sql-docker",
    category: "SYS // OPS",
    title: "SQL Server on Mac (Docker)",
    description:
      "Automated Bash lifecycle scripts for running an Azure SQL Edge container on Apple Silicon Macs without full VMs.",
    image: "/images/sql-docker.jpg",
    placeholderColor: "linear-gradient(135deg, #1d4ed8, #1e3a8a)",
    techStack: [
      { name: "Docker", icon: FaDocker, color: "#2496ED" },
      { name: "Bash", icon: VscTerminalBash, color: "#4EAA25" },
      { name: "SQL Server", icon: BsDatabaseFillDown, color: "#CC292B" },
    ],
    githubUrl: "https://github.com/seif-a096/SQL_Docker",
  },
  {
    id: "l5-game-demo",
    category: "GAME // WASM",
    title: "L5 Football Penalty Demo",
    description:
      "Interactive 2D penalty shootout game built with Lua and LÖVE, featuring coordinate-based stereo audio panning and WebAssembly browser compilation via love.js.",
    image: "/images/l5-game.jpg",
    placeholderColor: "linear-gradient(135deg, #0f766e, #064e3b)",
    techStack: [
      { name: "Lua", icon: SiLua, color: "#2C2D72" },
      { name: "LÖVE / WASM", icon: FaGamepad, color: "#EA316E" },
    ],
    githubUrl: "https://github.com/seif-a096/l5-game-demo",
    liveUrl: "https://l5-game-demo.vercel.app/",
  },
];

import * as React from "react";

import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import {
  FaBrain,
  FaDocker,
  FaEye,
  FaMicrochip,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { SiCplusplus, SiPytorch } from "react-icons/si";
import CursorLens from "./CursorLens";
import SectionBlock from "./components/SectionBlock";
import LoadingScreen from "./components/LoadingScreen";
import { projectsData } from "./components/ProjectsData";
import ProjectCard from "./components/ProjectCard";
import AnimatedHobbyStickers from "./components/AnimatedHobbyStickers";
import SiteHeader from "./components/SiteHeader";
import HeroHud from "./components/HeroHud";
import { useIsMobile } from "./hooks/useIsMobile";

// Lazy-loaded heavy components for performance
const FloatingSkillsCloud = React.lazy(
  () => import("./components/FloatingSkillsCloud"),
);
const CertificationsGallery = React.lazy(
  () => import("./components/CertificationsGallery"),
);
const ContactSection = React.lazy(() => import("./components/ContactSection"));
import "./App.css";
import aboutImage from "./assets/about_me.jpg";
import baseImg from "./assets/base.png";
import revealImg from "./assets/reveal.png";

type TechBadge = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  left: string;
  top: string;
  delay: string;
};

const techBadges: TechBadge[] = [
  { label: "PyTorch", icon: SiPytorch, left: "4%", top: "70%", delay: "0s" },
  { label: "Python", icon: FaPython, left: "11%", top: "46%", delay: "0.4s" },
  { label: "OpenCV", icon: FaEye, left: "24%", top: "26%", delay: "0.8s" },
  { label: "RAG & LLMs", icon: FaBrain, left: "42%", top: "14%", delay: "1.2s" },
  { label: "C / C++", icon: SiCplusplus, left: "60%", top: "13%", delay: "1.6s" },
  { label: "VHDL", icon: FaMicrochip, left: "77%", top: "24%", delay: "2s" },
  { label: "React / TS", icon: FaReact, left: "90%", top: "44%", delay: "2.4s" },
  { label: "Docker", icon: FaDocker, left: "96%", top: "68%", delay: "2.8s" },
];

const navLinks = [
  { label: "HOME", id: "hero" },
  { label: "ABOUT ME", id: "about" },
  { label: "SKILLS", id: "skills" },
  { label: "PROJECTS", id: "projects" },
  { label: "EXPERIENCE / LEARNING", id: "experience" },
  { label: "CONTACT", id: "contact" },
];

// Reusable scroll-reveal wrapper component
function SectionReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      className="section-reveal"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function AppContent() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState("hero");
  const [onDarkBg, setOnDarkBg] = React.useState(false);
  const [showAllMobileProjects, setShowAllMobileProjects] =
    React.useState(false);
  const isMobile = useIsMobile(768);
  const [theme, setTheme] = React.useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("portfolio-theme");
    return saved === "light" ? "light" : "dark";
  });
  const aboutRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = React.useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const isLightTheme = theme === "light";

  const { scrollYProgress: heroToAboutProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "start start"],
  });

  // Calculate header color based on scroll & theme
  // On mobile, hero+about are unified with the dark/light section background right away.
  // On desktop, Hero is light background -> text should be dark (#2c330f) until About.
  const headerTextColor = useTransform(
    heroToAboutProgress,
    [0.1, 0.4],
    isLightTheme
      ? ["#1f2414", "#1f2414"]
      : isMobile
        ? ["#e2e0d4", "#e2e0d4"]
        : ["#2c330f", "#e2e0d4"],
  );

  const headerBorderColor = useTransform(
    heroToAboutProgress,
    [0.1, 0.4],
    isLightTheme
      ? ["rgba(31, 36, 20, 0.35)", "rgba(31, 36, 20, 0.35)"]
      : isMobile
        ? ["rgba(255, 255, 255, 0.4)", "rgba(255, 255, 255, 0.4)"]
        : ["rgba(44, 51, 15, 0.4)", "rgba(255, 255, 255, 0.4)"],
  );

  // Track when we've scrolled onto a dark section
  useMotionValueEvent(heroToAboutProgress, "change", (v) => {
    setOnDarkBg(!isLightTheme && (isMobile || v > 0.25));
  });

  // Lines should be light when on dark backgrounds OR when menu is open in dark mode
  const needsLightLines = !isLightTheme && (isMobile || onDarkBg || isMenuOpen);

  const aboutContentOpacity = useTransform(
    heroToAboutProgress,
    [0, 0.45, 1],
    [0.2, 0.65, 1],
  );

  // Lock body scroll while nav is open
  React.useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className="page-root">
      <SiteHeader
        isMenuOpen={isMenuOpen}
        needsLightLines={needsLightLines}
        headerTextColor={headerTextColor}
        headerBorderColor={headerBorderColor}
        activeSection={activeSection}
        navLinks={navLinks}
        theme={theme}
        onToggleTheme={toggleTheme}
        onToggleMenu={() => setIsMenuOpen((prev) => !prev)}
        onNavigate={scrollToSection}
      />

      {isMobile ? (
        /* Unified Mobile Hero + About Section */
        <SectionBlock
          id="hero"
          className="mobile-hero-about-section"
          sectionRef={aboutRef}
          blob={{
            backgroundColor: isLightTheme ? "#f2f3ea" : "#171a10",
            blobColor: isLightTheme ? "#6b8518" : "#d2ff00",
            blobCount: 6,
            blobSize: 240,
            blobComplexity: 140,
            blobSpeed: 0.5,
            strokeOpacity: isLightTheme ? 0.14 : 0.18,
          }}
        >
          <div id="about" className="mobile-hero-about-inner">
            <div className="mobile-hero-top">
              <div className="mobile-hero-photo-card">
                <img
                  src={aboutImage}
                  alt="Seif Atef"
                  className="mobile-hero-photo"
                />
              </div>

              <div className="mobile-hero-intro">
                <span className="mobile-hero-role">
                  Software Developer
                  <br />
                  Systems &amp; Applied AI
                </span>
                <div className="mobile-hero-badges" aria-hidden="true">
                  {techBadges.slice(0, 6).map((badge) => {
                    const Icon = badge.icon;
                    return (
                      <span
                        key={badge.label}
                        className="mobile-hero-badge"
                        style={{ animationDelay: badge.delay }}
                      >
                        <Icon className="tech-badge-icon" />
                        <span>{badge.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="about-copy mobile-about-copy">
              <h2 className="about-heading about-heading-row">
                About Me <AnimatedHobbyStickers />
              </h2>
              <p>
                I&apos;m a Computer Engineering student at Cairo University
                interested in building intelligent software systems—spanning
                systems programming, computer architecture, machine learning,
                deep learning, and computer vision.
              </p>
              <p>
                I&apos;ve built multi-process systems in C, VHDL processor
                pipelines, ML inference APIs, traffic-sign CV pipelines, and
                first-principles neural networks in PyTorch. Currently expanding
                into RAG, vector search, and agentic AI systems.
              </p>
              <blockquote className="about-quote">
                I don&apos;t always have a solution, but I know how to find one.
              </blockquote>
            </div>
          </div>
        </SectionBlock>
      ) : (
        <>
          <section id="hero" className="hero-section">
            <HeroHud badges={techBadges} />

            <CursorLens
              baseImage={baseImg}
              revealImage={revealImg}
              objectFit="cover"
              backgroundColor={isLightTheme ? "#f5f4ef" : "#F2F2F2"}
              blobOutlineColor={isLightTheme ? "#8c9670" : "#A1A1A1"}
              parallaxStrength={8}
              showBackground={true}
              bgBlobCount={11}
              bgBlobSize={300}
              bgBlobComplexity={200}
              bgBlobSpeed={0.8}
              blobStrokeWidth={1.5}
              previewCursor={false}
              blobSize={400}
              shapeComplexity={1.5}
              roughness={50}
              speed={600}
              viscosity={4}
            />
          </section>

          {/* About Me — deep olive dark (or warm cream-olive in light mode) */}
          <SectionBlock
            id="about"
            className="about-section"
            sectionRef={aboutRef}
            blob={{
              backgroundColor: isLightTheme ? "#f2f3ea" : "#171a10",
              blobColor: isLightTheme ? "#6b8518" : "#d2ff00",
              blobCount: 9,
              blobSize: 300,
              blobComplexity: 180,
              blobSpeed: 0.6,
              strokeOpacity: isLightTheme ? 0.14 : 0.18,
            }}
          >
            <SectionReveal>
              <motion.div
                className="about-layout"
                style={{ opacity: aboutContentOpacity }}
              >
                <div className="about-photo-wrap">
                  <img
                    src={aboutImage}
                    alt="Seif Atef"
                    className="about-photo"
                    loading="lazy"
                  />
                </div>

                <div className="about-copy">
                  <h2 className="about-heading about-heading-row">
                    About Me <AnimatedHobbyStickers />
                  </h2>
                  <p>
                    I&apos;m a Computer Engineering student at Cairo University
                    interested in building intelligent software systems. My work
                    spans software engineering, systems programming, computer
                    architecture, machine learning, deep learning and computer
                    vision.
                  </p>
                  <p>
                    I&apos;ve developed multi-process systems in C, worked on
                    processor architecture using VHDL, built backend services
                    and ML inference APIs, and implemented computer-vision
                    pipelines for traffic-sign recognition. I&apos;ve also
                    explored deep learning from first principles through
                    automatic differentiation, neural-network implementations
                    and language modelling using PyTorch.
                  </p>
                  <p>
                    Currently, I&apos;m expanding my AI expertise into LLM
                    applications, embeddings, vector search, retrieval-augmented
                    generation (RAG), and agentic AI systems, including tool use
                    and multi-agent orchestration.
                  </p>
                  <p>
                    I&apos;m particularly interested in intelligent systems,
                    computer vision, robotics and perception, and the
                    intersection of software engineering and AI.
                  </p>
                  <blockquote className="about-quote">
                    I don&apos;t always have a solution, but I know how to find
                    one.
                  </blockquote>
                </div>
              </motion.div>
            </SectionReveal>
          </SectionBlock>
        </>
      )}

      {/* Skills — near-black blue-grey (or cool alabaster in light mode) */}
      <SectionBlock
        id="skills"
        blob={{
          backgroundColor: isLightTheme ? "#eef2f5" : "#0e1117",
          blobColor: isLightTheme ? "#0284c7" : "#00d4ff",
          blobCount: 11,
          blobSize: 260,
          blobComplexity: 140,
          blobSpeed: 0.8,
          strokeOpacity: isLightTheme ? 0.12 : 0.15,
        }}
      >
        <SectionReveal>
          <div className="skills-layout">
            {/* Left Text Column */}
            <div className="skills-copy">
              <h2 className="section-title skills-title">Skills</h2>
              <p className="skills-description">
                A multidisciplinary toolkit spanning deep learning, computer
                vision, and RAG systems to low-level C/VHDL architecture and
                full-stack engineering.
                <br />
                <br />
                Explore the languages, ML frameworks, and systems tools that
                power my work.
              </p>
            </div>

            {/* Right 3D Cloud Column */}
            <div className="skills-canvas-container">
              <React.Suspense
                fallback={
                  <div className="section-loading-fallback">
                    Loading 3D Engine...
                  </div>
                }
              >
                <FloatingSkillsCloud />
              </React.Suspense>
            </div>
          </div>
        </SectionReveal>
      </SectionBlock>

      {/* Projects — dark charcoal (or warm parchment in light mode) */}
      <SectionBlock
        id="projects"
        className="projects-section"
        blob={{
          backgroundColor: isLightTheme ? "#f6f2eb" : "#14110e",
          blobColor: isLightTheme ? "#d97706" : "#ff9500",
          blobCount: 10,
          blobSize: 320,
          blobComplexity: 200,
          blobSpeed: 0.5,
          strokeOpacity: isLightTheme ? 0.12 : 0.16,
        }}
      >
        <div className="projects-shell">
          <SectionReveal>
            <h2 className="section-title section-title-center">Projects</h2>

            <div className="projects-grid">
              {(isMobile && !showAllMobileProjects
                ? projectsData.filter((p) =>
                    [
                      "classical-cv-sign-detection",
                      "sammili-bigram-lm",
                      "micrograd-from-scratch",
                      "octopi-ml-api",
                      "vhdl-processor",
                      "prodexa-frontend",
                    ].includes(p.id),
                  )
                : projectsData
              ).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {isMobile && (
              <div className="mobile-projects-toggle-wrap">
                <button
                  type="button"
                  className="mobile-projects-toggle-btn"
                  onClick={() => setShowAllMobileProjects((prev) => !prev)}
                >
                  {showAllMobileProjects
                    ? "Show fewer projects"
                    : `Show all ${projectsData.length} projects`}
                </button>
              </div>
            )}
          </SectionReveal>
        </div>
      </SectionBlock>

      {/* Experience — dark olive-green (or soft sage-paper in light mode) */}
      <SectionBlock
        id="experience"
        className="experience-section"
        blob={{
          backgroundColor: isLightTheme ? "#eff4ed" : "#111810",
          blobColor: isLightTheme ? "#4d7c0f" : "#a8c400",
          blobCount: 8,
          blobSize: 340,
          blobComplexity: 160,
          blobSpeed: 0.65,
          strokeOpacity: isLightTheme ? 0.14 : 0.2,
        }}
      >
        <SectionReveal>
          <React.Suspense
            fallback={
              <div className="section-loading-fallback padded">
                Loading Experience...
              </div>
            }
          >
            <CertificationsGallery />
          </React.Suspense>
        </SectionReveal>
      </SectionBlock>

      {/* Contact — deep charcoal-purple (or soft lavender-paper in light mode) */}
      <SectionBlock
        id="contact"
        className="contact-section"
        blob={{
          backgroundColor: isLightTheme ? "#f2eff7" : "#110f17",
          blobColor: isLightTheme ? "#7c3aed" : "#9b7fea",
          blobCount: 9,
          blobSize: 290,
          blobComplexity: 150,
          blobSpeed: 0.55,
          strokeOpacity: isLightTheme ? 0.12 : 0.18,
        }}
      >
        <SectionReveal>
          <React.Suspense
            fallback={
              <div className="section-loading-fallback padded">
                Loading Contact...
              </div>
            }
          >
            <ContactSection />
          </React.Suspense>
        </SectionReveal>
      </SectionBlock>
    </div>
  );
}

function App() {
  const [loaded, setLoaded] = React.useState(false);
  const onDone = React.useCallback(() => {
    setLoaded(true);
    // Fire after the next paint so the loader has unmounted and the hero
    // element has its final layout — CursorLens listens for this to prime
    // the reveal blob at the cursor's current position without needing a move.
    requestAnimationFrame(() => {
      window.dispatchEvent(new CustomEvent("cursor-prime"));
    });
  }, []);

  return (
    <>
      {/* Site renders underneath so resources preload during the loader */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <AppContent />
      </motion.div>

      {/* Loader sits on top (fixed z-9999), unmounts after flash */}
      <AnimatePresence>
        {!loaded && <LoadingScreen key="loader" onDone={onDone} />}
      </AnimatePresence>
    </>
  );
}

export default App;

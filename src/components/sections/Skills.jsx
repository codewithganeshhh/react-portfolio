import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaJava, FaNodeJs } from "react-icons/fa";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiExpress,
  SiTailwindcss,
  SiPython,
  SiCplusplus,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiHtml5,
  SiCss3,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiGooglecloud,
  SiLinux,
  SiNginx,
  SiPostman,
  SiVercel,
  SiJsonwebtokens,
  SiMui,
  SiPhp,
  SiFirebase,
  SiGraphql,
  SiGit,
} from "react-icons/si";
import { TbInfinity } from "react-icons/tb";
import {
  LuLayers,
  LuNetwork,
  LuLayoutGrid,
  LuServer,
  LuContainer,
  LuDatabase,
  LuTerminal,
} from "react-icons/lu";
import { marqueeRow1, marqueeRow2, categories } from "../../constants/skills";

// Official brand icons lookup
const iconMap = {
  react: <SiReact className="text-[#61DAFB]" />,
  nextjs: <SiNextdotjs className="text-white" />,
  typescript: <SiTypescript className="text-[#3178C6]" />,
  javascript: <SiJavascript className="text-[#F7DF1E]" />,
  node: <FaNodeJs className="text-[#68A063]" />,
  express: <SiExpress className="text-[#CBD5E1]" />,
  tailwind: <SiTailwindcss className="text-[#38BDF8]" />,
  python: <SiPython className="text-[#3776AB]" />,
  cpp: <SiCplusplus className="text-[#00599C]" />,
  java: <FaJava className="text-[#EA2D2E]" />,
  postgresql: <SiPostgresql className="text-[#4169E1]" />,
  mongodb: <SiMongodb className="text-[#47A248]" />,
  mysql: <SiMysql className="text-[#4479A1]" />,
  redis: <SiRedis className="text-[#DC382D]" />,
  html: <SiHtml5 className="text-[#E34F26]" />,
  css: <SiCss3 className="text-[#1572B6]" />,
  docker: <SiDocker className="text-[#2496ED]" />,
  kubernetes: <SiKubernetes className="text-[#326CE5]" />,
  cicd: <TbInfinity className="text-[#38BDF8]" />,
  githubactions: <SiGithubactions className="text-[#2088FF]" />,
  gcp: <SiGooglecloud className="text-[#4285F4]" />,
  git: <SiGit className="text-[#F05032]" />,
  linux: <SiLinux className="text-[#FCC624]" />,
  nginx: <SiNginx className="text-[#009639]" />,
  rest: <LuNetwork className="text-[#06B6D4]" />,
  postman: <SiPostman className="text-[#FF6C37]" />,
  vercel: <SiVercel className="text-white" />,
  jwt: <SiJsonwebtokens className="text-[#D63AFF]" />,
  mui: <SiMui className="text-[#007FFF]" />,
  php: <SiPhp className="text-[#777BB4]" />,
  firebase: <SiFirebase className="text-[#FFCA28]" />,
  graphql: <SiGraphql className="text-[#E10098]" />,
  mvc: <LuLayers className="text-[#38BDF8]" />,
};

// Uniform domain styling & icon mapping
const DOMAIN_THEMES = {
  frontend: {
    icon: <LuLayoutGrid className="text-base text-blue-400" />,
    iconWrap: "bg-blue-950/60 border-blue-800/60 group-hover/row:border-blue-500/60 group-hover/row:bg-blue-900/50",
    bar: "bg-blue-500",
  },
  backend: {
    icon: <LuServer className="text-base text-emerald-400" />,
    iconWrap: "bg-emerald-950/60 border-emerald-800/60 group-hover/row:border-emerald-500/60 group-hover/row:bg-emerald-900/50",
    bar: "bg-emerald-500",
  },
  devops: {
    icon: <LuContainer className="text-base text-cyan-400" />,
    iconWrap: "bg-cyan-950/60 border-cyan-800/60 group-hover/row:border-cyan-500/60 group-hover/row:bg-cyan-900/50",
    bar: "bg-cyan-400",
  },
  database: {
    icon: <LuDatabase className="text-base text-purple-400" />,
    iconWrap: "bg-purple-950/60 border-purple-800/60 group-hover/row:border-purple-500/60 group-hover/row:bg-purple-900/50",
    bar: "bg-purple-500",
  },
  languages: {
    icon: <LuTerminal className="text-base text-amber-400" />,
    iconWrap: "bg-amber-950/60 border-amber-800/60 group-hover/row:border-amber-500/60 group-hover/row:bg-amber-900/50",
    bar: "bg-amber-400",
  },
};

const MinimalMarqueeItem = ({ tech }) => (
  <div className="group/item flex flex-col items-center justify-center gap-2.5 px-4 py-2 shrink-0 cursor-default select-none">
    <div className="w-12 h-12 flex items-center justify-center text-4xl transition-all duration-300 group-hover/item:scale-115 group-hover/item:-translate-y-1">
      {iconMap[tech.icon] || <span className="text-lg font-bold">{tech.name[0]}</span>}
    </div>
    <span className="text-xs sm:text-sm font-medium text-slate-300 group-hover/item:text-white transition-colors tracking-wide text-center whitespace-nowrap">
      {tech.name}
    </span>
  </div>
);

const InfiniteMarqueeTrack = ({ items, animationClass }) => {
  const displayItems = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-3">
      <div className={`${animationClass} flex items-center gap-10 sm:gap-14 py-2`}>
        {displayItems.map((tech, index) => (
          <MinimalMarqueeItem key={`${tech.name}-${index}`} tech={tech} />
        ))}
      </div>
    </div>
  );
};

const Skills = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filterTabs = [
    { key: "All", label: "All" },
    ...categories.map((c) => ({ key: c.title, label: c.tabLabel || c.title })),
  ];

  const displayedCategories =
    selectedFilter === "All"
      ? categories
      : categories.filter((c) => c.title === selectedFilter);

  return (
    <section
      id="skills"
      className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#030712] text-slate-100 overflow-hidden border-t border-slate-800/60"
    >
      {/* Subtle Top Glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-600/10 via-cyan-500/5 to-transparent blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-800/40 text-blue-400 text-xs font-mono font-semibold uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>Technologies &amp; Systems</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            My Tech Stack
          </h2>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Full-stack engineering stack with containerized deployments, cloud services, and scalable architecture patterns.
          </p>
        </div>

        {/* 2-Row Bidirectional Marquee */}
        <div className="relative py-4 space-y-6">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-36 z-20 bg-gradient-to-r from-[#030712] via-[#030712]/90 to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-36 z-20 bg-gradient-to-l from-[#030712] via-[#030712]/90 to-transparent" />

          <InfiniteMarqueeTrack items={marqueeRow1} animationClass="animate-marquee-left" />
          <InfiniteMarqueeTrack items={marqueeRow2} animationClass="animate-marquee-right" />
        </div>

        {/* Architectural Domain Matrix */}
        <div className="space-y-6 pt-4">
          {/* Header & Crisp Single-Row Filter Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-semibold text-blue-400 uppercase tracking-widest">
                Architecture Breakdown
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Core Engineering Matrix
              </h3>
            </div>

            {/* Segmented Tab Bar */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-800/90 self-start lg:self-auto">
              {filterTabs.map((tab) => {
                const isActive = selectedFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSelectedFilter(tab.key)}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skillsFilterActive"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-blue-600 shadow-md shadow-blue-600/25"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Balanced Hairline Row Surface */}
          <div className="rounded-2xl border border-slate-800/80 bg-[#070c18]/75 backdrop-blur-md divide-y divide-slate-800/70 overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]">
            <AnimatePresence mode="popLayout">
              {displayedCategories.map((cat) => {
                const theme = DOMAIN_THEMES[cat.domainKey] || DOMAIN_THEMES.frontend;

                return (
                  <motion.div
                    layout="position"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    key={cat.title}
                    className="group/row relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-7 items-center hover:bg-slate-900/45 transition-colors duration-300"
                  >
                    {/* Left Edge Hover Accent */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:block absolute left-0 top-5 bottom-5 w-[3px] rounded-r-full opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 ${theme.bar}`}
                    />

                    {/* Domain Summary Column */}
                    <div className="lg:col-span-4 space-y-2">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 group-hover/row:scale-105 ${theme.iconWrap}`}
                        >
                          {theme.icon}
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-white tracking-tight">
                          {cat.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed pl-12">
                        {cat.desc}
                      </p>
                    </div>

                    {/* Interactive Tech Chips Column */}
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap gap-2.5">
                        {cat.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="group/chip relative inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800/90 hover:border-slate-700 hover:bg-slate-900 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                          >
                            {/* Subtle brand color wash on hover */}
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover/chip:opacity-100 transition-opacity duration-200"
                              style={{
                                background: `radial-gradient(circle at 20% 50%, ${skill.color}16 0%, transparent 72%)`,
                                boxShadow: `inset 0 0 0 1px ${skill.color}38`,
                              }}
                            />

                            <span className="relative z-10 text-base sm:text-lg flex items-center shrink-0 transition-transform duration-200 group-hover/chip:scale-110">
                              {iconMap[skill.icon] || (
                                <span className="font-bold text-xs">{skill.name[0]}</span>
                              )}
                            </span>

                            <span className="relative z-10 text-xs sm:text-[13px] font-semibold text-slate-100 group-hover/chip:text-white whitespace-nowrap">
                              {skill.name}
                            </span>

                            {skill.role && (
                              <>
                                <span className="hidden sm:inline relative z-10 text-slate-700 text-xs">
                                  ·
                                </span>
                                <span className="hidden sm:inline relative z-10 text-[11px] font-medium text-slate-400 group-hover/chip:text-slate-300 whitespace-nowrap">
                                  {skill.role}
                                </span>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

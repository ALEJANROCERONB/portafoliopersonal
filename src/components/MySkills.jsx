import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaPhp,
  FaJava,
  FaProjectDiagram,
} from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiFirebase,
  SiLaravel,
  SiExpo,
  SiAngular,
  SiTypescript,
  SiSpringboot,
  SiRedux,
  SiVercel,
  SiAmazonwebservices,
  SiDigitalocean,
  SiDocker,
  SiPostman,
  SiFigma,
  SiNextdotjs,
} from "react-icons/si";
import "../styles/MySkills.css";
import Footer from "./Footer";
import { useLang } from "../i18n/LanguageContext";


const skillGroups = [
  {
    key: "frontend",
    skills: [
      { name: "Angular", icon: <SiAngular color="#DD0031" />, level: 88 },
      { name: "React JS", icon: <FaReact color="#61DBFB" />, level: 95 },
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" />, level: 90 },
      { name: "JavaScript", icon: <FaJs color="#F7DF1E" />, level: 92 },
      { name: "HTML5", icon: <FaHtml5 color="#E44D26" />, level: 95 },
      { name: "CSS3", icon: <FaCss3Alt color="#1572B6" />, level: 90 },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#38B2AC" />, level: 85 },
      { name: "Next.js", icon: <SiNextdotjs color="#fff" />, level: 80 },
      { name: "Redux", icon: <SiRedux color="#764ABC" />, level: 82 },
      { name: "Redux Toolkit", icon: <SiRedux color="#764ABC" />, level: 80 },
    ],
  },
  {
    key: "mobile",
    skills: [
      { name: "React Native", icon: <FaReact color="#61DBFB" />, level: 90 },
      { name: "Expo", icon: <SiExpo color="#fff" />, level: 88 },
      { name: "Firebase", icon: <SiFirebase color="#FFCA28" />, level: 80 },
    ],
  },
  {
    key: "backend",
    skills: [
      { name: "Java", icon: <FaJava color="#F89820" />, level: 88 },
      { name: "Spring Boot", icon: <SiSpringboot color="#6DB33F" />, level: 85 },
      { name: "Microservices", icon: <FaProjectDiagram color="#C2A072" />, level: 82 },
      { name: "Laravel", icon: <SiLaravel color="#FF2D20" />, level: 85 },
      { name: "PHP", icon: <FaPhp color="#8993BE" />, level: 82 },
      { name: "Node.js", icon: <FaNodeJs color="#3C873A" />, level: 75 },
      { name: "MySQL", icon: <SiMysql color="#00758F" />, level: 88 },
      { name: "MongoDB", icon: <SiMongodb color="#4DB33D" />, level: 72 },
    ],
  },
  {
    key: "tools",
    skills: [
      { name: "Git", icon: <FaGitAlt color="#F1502F" />, level: 90 },
      { name: "Docker", icon: <SiDocker color="#2496ED" />, level: 75 },
      { name: "Figma", icon: <SiFigma color="#F24E1E" />, level: 78 },
      { name: "Postman", icon: <SiPostman color="#FF6C37" />, level: 85 },
      { name: "Vercel", icon: <SiVercel color="#fff" />, level: 82 },
      { name: "AWS", icon: <SiAmazonwebservices color="#FF9900" />, level: 70 },
      { name: "DigitalOcean", icon: <SiDigitalocean color="#0080FF" />, level: 72 },
    ],
  },
];

export default function MySkills() {
  const { t } = useLang();
  return (
    <div className="skills-section" data-section="skills">
      <div className="skills-header" data-reveal-stagger="90">
        <span className="skills-eyebrow">{t("skills.eyebrow")}</span>
        <h2 className="skills-heading" data-reveal="title">{t("skills.heading")}</h2>
        <p className="skills-subheading">{t("skills.sub")}</p>
      </div>

      <div className="skills-groups">
        {skillGroups.map((group) => (
          <div key={group.key} className="skills-group spotlight" data-reveal>
            <h3 className="skills-group-label">{t(`skills.groups.${group.key}`)}</h3>
            <div className="skills-list" data-reveal-stagger="70">
              {group.skills.map((skill) => {
                return (
                  <div key={skill.name} className="skill-row" data-reveal="left">
                    <div className="skill-row-top">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div
                        className="skill-bar-fill"
                        style={{ "--fill": `${skill.level}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";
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
} from "react-icons/si";
import "../styles/MySkills.css";
import Footer from "./Footer";

const skillGroups = [
  {
    label: "Frontend",
    skills: [
      { name: "Angular", icon: <SiAngular color="#DD0031" />, level: 88 },
      { name: "React JS", icon: <FaReact color="#61DBFB" />, level: 95 },
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" />, level: 90 },
      { name: "JavaScript", icon: <FaJs color="#F7DF1E" />, level: 92 },
      { name: "HTML5", icon: <FaHtml5 color="#E44D26" />, level: 95 },
      { name: "CSS3", icon: <FaCss3Alt color="#1572B6" />, level: 90 },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#38B2AC" />, level: 85 },
    ],
  },
  {
    label: "Mobile",
    skills: [
      { name: "React Native", icon: <FaReact color="#61DBFB" />, level: 90 },
      { name: "Expo", icon: <SiExpo color="#fff" />, level: 88 },
      { name: "Firebase", icon: <SiFirebase color="#FFCA28" />, level: 80 },
    ],
  },
  {
    label: "Backend & DB",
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
    label: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt color="#F1502F" />, level: 90 },
    ],
  },
];

export default function MySkills() {
  const [visible, setVisible] = useState([]);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute("data-idx"), 10);
            setVisible((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  let globalIdx = 0;

  return (
    <div className="skills-section">
      <div className="skills-header">
        <span className="skills-eyebrow">My Stack</span>
        <h2 className="skills-heading">Skills & Technologies</h2>
        <p className="skills-subheading">
          The tools I reach for to build fast, scalable, and maintainable products.
        </p>
      </div>

      <div className="skills-groups">
        {skillGroups.map((group) => (
          <div key={group.label} className="skills-group">
            <h3 className="skills-group-label">{group.label}</h3>
            <div className="skills-list">
              {group.skills.map((skill) => {
                const idx = globalIdx++;
                return (
                  <div
                    key={skill.name}
                    ref={(el) => (refs.current[idx] = el)}
                    data-idx={idx}
                    className={`skill-row ${visible.includes(idx) ? "show" : ""}`}
                    style={{ "--delay": `${(idx % 5) * 60}ms` }}
                  >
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

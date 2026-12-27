import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaPhp,
  FaRobot,
  FaLinux,
  FaTerminal,
  FaNetworkWired,
  FaServer,
} from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiFirebase,
  SiLaravel,
  SiExpo,
  SiTypescript,
  SiRedux,
  SiVercel,
  SiAmazonwebservices,
  SiDigitalocean,
  SiDocker,
  SiPostman,
  SiFigma,
  SiNextdotjs,
  SiShopify,
  SiWordpress,
} from "react-icons/si";
import "../styles/MySkills.css";
import Footer from "./Footer";
import { useLang } from "../i18n/LanguageContext";


const skillGroups = [
  {
    key: "frontend",
    skills: [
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
      { name: "Figma", icon: <SiFigma color="#F24E1E" />, level: 78 },
      { name: "Postman", icon: <SiPostman color="#FF6C37" />, level: 85 },
      { name: "Shopify", icon: <SiShopify color="#95BF47" />, level: 80 },
      { name: "WordPress", icon: <SiWordpress color="#21759B" />, level: 78 },
    ],
  },
  {
    key: "automation",
    skills: [
      { name: "n8n", icon: <FaRobot color="#EA4B71" />, level: 90 },
      { name: "AI Agents", icon: <FaRobot color="#EA4B71" />, level: 88 },
      { name: "OpenAI API", icon: <FaRobot color="#10A37F" />, level: 90 },
      { name: "Anthropic Claude API", icon: <FaRobot color="#D97757" />, level: 82 },
      { name: "LLM Integration", icon: <FaRobot color="#8B5CF6" />, level: 88 },
      { name: "Prompt Engineering", icon: <FaRobot color="#8B5CF6" />, level: 90 },
      { name: "RAG", icon: <FaNetworkWired color="#0EA5E9" />, level: 82 },
      { name: "LangChain", icon: <FaNetworkWired color="#22C55E" />, level: 78 },
      { name: "Vector Databases", icon: <SiMongodb color="#4DB33D" />, level: 78 },
      { name: "Embeddings", icon: <FaNetworkWired color="#6366F1" />, level: 80 },
      { name: "Webhooks", icon: <FaNetworkWired color="#F59E0B" />, level: 92 },
      { name: "REST API Integration", icon: <FaNetworkWired color="#0EA5E9" />, level: 90 },
      { name: "JSON & Structured Outputs", icon: <FaJs color="#F7DF1E" />, level: 88 },
    ],
  },
  {
    key: "deployment",
    skills: [
      { name: "Docker & Docker Compose", icon: <SiDocker color="#2496ED" />, level: 82 },
      { name: "GitHub Actions", icon: <FaGitAlt color="#F1502F" />, level: 82 },
      { name: "CI/CD Pipelines", icon: <FaGitAlt color="#F1502F" />, level: 80 },
      { name: "Linux VPS", icon: <FaLinux color="#FCC624" />, level: 88 },
      { name: "Nginx", icon: <FaServer color="#009639" />, level: 82 },
      { name: "Reverse Proxy", icon: <FaNetworkWired color="#0EA5E9" />, level: 80 },
      { name: "SSL / Let's Encrypt", icon: <FaNetworkWired color="#10B981" />, level: 82 },
      { name: "SSH Key Management", icon: <FaTerminal color="#111111" />, level: 88 },
      { name: "Environment Variables", icon: <FaTerminal color="#111111" />, level: 85 },
      { name: "PM2 Process Manager", icon: <FaServer color="#2B037A" />, level: 80 },
      { name: "Vercel", icon: <SiVercel color="#fff" />, level: 82 },
      { name: "AWS", icon: <SiAmazonwebservices color="#FF9900" />, level: 70 },
      { name: "DigitalOcean", icon: <SiDigitalocean color="#0080FF" />, level: 72 },
      { name: "Firebase Hosting", icon: <SiFirebase color="#FFCA28" />, level: 80 },
      { name: "Log & Health Monitoring", icon: <FaTerminal color="#111111" />, level: 82 },
    ],
  },
  {
    key: "linux",
    skills: [
      { name: "Linux", icon: <FaLinux color="#FCC624" />, level: 88 },
      { name: "Ubuntu", icon: <FaLinux color="#E95420" />, level: 88 },
      { name: "Debian", icon: <FaLinux color="#A81D33" />, level: 82 },
      { name: "Bash", icon: <FaTerminal color="#4EAA25" />, level: 88 },
      { name: "Shell Scripting", icon: <FaTerminal color="#4EAA25" />, level: 85 },
      { name: "SSH", icon: <FaTerminal color="#111111" />, level: 88 },
      { name: "systemd", icon: <FaLinux color="#111111" />, level: 78 },
      { name: "Cron", icon: <FaTerminal color="#111111" />, level: 82 },
      { name: "Nginx", icon: <FaServer color="#009639" />, level: 82 },
      { name: "SSL / Let's Encrypt", icon: <FaNetworkWired color="#10B981" />, level: 82 },
      { name: "VPS Administration", icon: <FaLinux color="#111111" />, level: 85 },
      { name: "Docker Compose", icon: <SiDocker color="#2496ED" />, level: 82 },
      { name: "Reverse Proxy", icon: <FaNetworkWired color="#0EA5E9" />, level: 80 },
      { name: "CI/CD", icon: <FaGitAlt color="#F1502F" />, level: 78 },
      { name: "UFW Firewall", icon: <FaLinux color="#EF4444" />, level: 80 },
      { name: "Log & Process Management", icon: <FaTerminal color="#111111" />, level: 82 },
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
          <div key={group.key} className={`skills-group skills-group--${group.key} spotlight`} data-reveal>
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

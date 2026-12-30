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
      { name: "React JS", icon: <FaReact color="#61DBFB" /> },
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
      { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
      { name: "HTML5", icon: <FaHtml5 color="#E44D26" /> },
      { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss color="#38B2AC" /> },
      { name: "Next.js", icon: <SiNextdotjs color="#111111" /> },
      { name: "Redux", icon: <SiRedux color="#764ABC" /> },
      { name: "Redux Toolkit", icon: <SiRedux color="#764ABC" /> },
    ],
  },
  {
    key: "mobile",
    skills: [
      { name: "React Native", icon: <FaReact color="#61DBFB" /> },
      { name: "Expo", icon: <SiExpo color="#111111" /> },
      { name: "Firebase", icon: <SiFirebase color="#FFCA28" /> },
    ],
  },
  {
    key: "backend",
    skills: [
      { name: "Laravel", icon: <SiLaravel color="#FF2D20" /> },
      { name: "PHP", icon: <FaPhp color="#8993BE" /> },
      { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },
      { name: "MySQL", icon: <SiMysql color="#00758F" /> },
      { name: "MongoDB", icon: <SiMongodb color="#4DB33D" /> },
    ],
  },
  {
    key: "tools",
    skills: [
      { name: "Git", icon: <FaGitAlt color="#F1502F" /> },
      { name: "Figma", icon: <SiFigma color="#F24E1E" /> },
      { name: "Postman", icon: <SiPostman color="#FF6C37" /> },
      { name: "Shopify", icon: <SiShopify color="#95BF47" /> },
      { name: "WordPress", icon: <SiWordpress color="#21759B" /> },
    ],
  },
  {
    key: "automation",
    skills: [
      { name: "n8n", icon: <FaRobot color="#EA4B71" /> },
      { name: "AI Agents", icon: <FaRobot color="#EA4B71" /> },
      { name: "OpenAI API", icon: <FaRobot color="#10A37F" /> },
      { name: "Anthropic Claude API", icon: <FaRobot color="#D97757" /> },
      { name: "LLM Integration", icon: <FaRobot color="#8B5CF6" /> },
      { name: "Prompt Engineering", icon: <FaRobot color="#8B5CF6" /> },
      { name: "RAG", icon: <FaNetworkWired color="#0EA5E9" /> },
      { name: "LangChain", icon: <FaNetworkWired color="#22C55E" /> },
      { name: "Vector Databases", icon: <SiMongodb color="#4DB33D" /> },
      { name: "Embeddings", icon: <FaNetworkWired color="#6366F1" /> },
      { name: "Webhooks", icon: <FaNetworkWired color="#F59E0B" /> },
      { name: "REST API Integration", icon: <FaNetworkWired color="#0EA5E9" /> },
      { name: "JSON & Structured Outputs", icon: <FaJs color="#F7DF1E" /> },
    ],
  },
  {
    key: "deployment",
    skills: [
      { name: "Docker & Docker Compose", icon: <SiDocker color="#2496ED" /> },
      { name: "GitHub Actions", icon: <FaGitAlt color="#F1502F" /> },
      { name: "CI/CD Pipelines", icon: <FaGitAlt color="#F1502F" /> },
      { name: "Linux VPS", icon: <FaLinux color="#FCC624" /> },
      { name: "Nginx", icon: <FaServer color="#009639" /> },
      { name: "Reverse Proxy", icon: <FaNetworkWired color="#0EA5E9" /> },
      { name: "SSL / Let's Encrypt", icon: <FaNetworkWired color="#10B981" /> },
      { name: "SSH Key Management", icon: <FaTerminal color="#111111" /> },
      { name: "Environment Variables", icon: <FaTerminal color="#111111" /> },
      { name: "PM2 Process Manager", icon: <FaServer color="#2B037A" /> },
      { name: "Vercel", icon: <SiVercel color="#111111" /> },
      { name: "AWS", icon: <SiAmazonwebservices color="#FF9900" /> },
      { name: "DigitalOcean", icon: <SiDigitalocean color="#0080FF" /> },
      { name: "Firebase Hosting", icon: <SiFirebase color="#FFCA28" /> },
      { name: "Log & Health Monitoring", icon: <FaTerminal color="#111111" /> },
    ],
  },
  {
    key: "linux",
    skills: [
      { name: "Linux", icon: <FaLinux color="#FCC624" /> },
      { name: "Ubuntu", icon: <FaLinux color="#E95420" /> },
      { name: "Debian", icon: <FaLinux color="#A81D33" /> },
      { name: "Bash", icon: <FaTerminal color="#4EAA25" /> },
      { name: "Shell Scripting", icon: <FaTerminal color="#4EAA25" /> },
      { name: "SSH", icon: <FaTerminal color="#111111" /> },
      { name: "systemd", icon: <FaLinux color="#111111" /> },
      { name: "Cron", icon: <FaTerminal color="#111111" /> },
      { name: "Nginx", icon: <FaServer color="#009639" /> },
      { name: "SSL / Let's Encrypt", icon: <FaNetworkWired color="#10B981" /> },
      { name: "VPS Administration", icon: <FaLinux color="#111111" /> },
      { name: "Docker Compose", icon: <SiDocker color="#2496ED" /> },
      { name: "Reverse Proxy", icon: <FaNetworkWired color="#0EA5E9" /> },
      { name: "CI/CD", icon: <FaGitAlt color="#F1502F" /> },
      { name: "UFW Firewall", icon: <FaLinux color="#EF4444" /> },
      { name: "Log & Process Management", icon: <FaTerminal color="#111111" /> },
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
            <ul className="skills-list">
              {group.skills.map((skill) => (
                <li key={skill.name} className="skill-chip">
                  <span className="skill-icon" aria-hidden="true">{skill.icon}</span>
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

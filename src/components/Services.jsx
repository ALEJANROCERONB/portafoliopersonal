import React, { useEffect, useRef, useState } from "react";
import {
  FaCode,
  FaMobileAlt,
  FaServer,
  FaPaintBrush,
  FaDatabase,
  FaRocket,
} from "react-icons/fa";
import "../styles/Services.css";

const serviceList = [
  {
    icon: <FaCode />,
    title: "Web Development",
    short: "React · Laravel · Full-stack",
    description:
      "Modern, responsive web apps from landing pages to complex admin dashboards. I specialize in React for the frontend and Laravel for the backend — clean code, great performance, and built to scale.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile Apps",
    short: "iOS · Android · React Native",
    description:
      "Cross-platform mobile apps that feel native. From Expo projects to Bare React Native with custom Swift and Kotlin modules — I build mobile experiences that users actually enjoy.",
  },
  {
    icon: <FaServer />,
    title: "API & Backend",
    short: "Java · Spring Boot · Microservices",
    description:
      "Robust REST APIs and microservices with Java & Spring Boot, Laravel, and Node.js — clean data modeling, role-based auth, and real-time capabilities. I design backends that handle traffic spikes, complex business logic, and third-party integrations.",
  },
  {
    icon: <FaDatabase />,
    title: "Database Design",
    short: "MySQL · MongoDB · Performance",
    description:
      "Scalable schemas, optimized queries, and clean migrations. Whether relational or NoSQL, I focus on data integrity, indexing, and query performance that holds up at any scale.",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI / UX Design",
    short: "Figma · Tailwind · Accessibility",
    description:
      "From wireframes to polished interfaces — I design experiences that are both beautiful and functional. User research, prototyping, and usability testing are part of my process.",
  },
  {
    icon: <FaRocket />,
    title: "Deployment & DevOps",
    short: "Vercel · Firebase · Git",
    description:
      "I take projects all the way to production: CI/CD pipelines, cloud deployments, environment configuration, and monitoring. No handoffs — I ship and maintain.",
  },
];

export default function Services() {
  const [visibleItems, setVisibleItems] = useState([]);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute("data-index"), 10);
            setVisibleItems((prev) =>
              prev.includes(idx) ? prev : [...prev, idx]
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="services-section">
      <div className="services-header">
        <span className="services-eyebrow">What I Do</span>
        <h2 className="services-heading">Services</h2>
        <p className="services-subheading">
          End-to-end development across web, mobile, and backend — everything
          your product needs to go from idea to launch.
        </p>
      </div>

      <div className="services-grid">
        {serviceList.map((service, index) => (
          <div
            key={index}
            ref={(el) => (itemRefs.current[index] = el)}
            data-index={index}
            className={`service-card ${visibleItems.includes(index) ? "show" : ""}`}
            style={{ "--delay": `${index * 70}ms` }}
          >
            <div className="service-card-icon">{service.icon}</div>
            <div className="service-card-short">{service.short}</div>
            <h3 className="service-card-title">{service.title}</h3>
            <p className="service-card-desc">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

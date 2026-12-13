import React from "react";
import pic from "../assets/pic.webp";
import "../styles/AboutMe.css";

const stats = [
  { value: "3+", label: "Years of Experience" },
  { value: "10+", label: "Projects Shipped" },
  { value: "2", label: "Countries Served" },
  { value: "iOS & Android", label: "Mobile Platforms" },
];

const highlights = [
  { emoji: "⚡", text: "Full-stack web & mobile development" },
  { emoji: "🌐", text: "Bilingual — English & Spanish" },
  { emoji: "🛠", text: "Angular, React, TypeScript, Java & Spring Boot" },
  { emoji: "🤝", text: "Open to remote opportunities worldwide" },
];

export default function AboutMe() {
  return (
    <section className="aboutme-section" data-section="about">
      <div className="aboutme-inner">
        {/* Left column */}
        <div className="aboutme-left" data-reveal="left">
          <div className="aboutme-photo-wrap">
            <img src={pic} alt="Alejandro Cerón" className="aboutme-photo" />
            <div className="aboutme-photo-ring" aria-hidden="true" />
          </div>

          {/* Stats strip */}
          <div className="aboutme-stats" data-reveal-stagger="70">
            {stats.map((s) => (
              <div key={s.label} className="aboutme-stat">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="aboutme-right" data-reveal-stagger="90">
          <span className="aboutme-eyebrow">About Me</span>
          <h2 className="aboutme-heading" data-reveal="title">
            Turning ideas into<br />
            <span className="aboutme-heading-accent">real products</span>
          </h2>

          <p className="aboutme-body">
            I'm a passionate full-stack developer specializing in Angular, React,
            TypeScript on the frontend and Java, Spring Boot and microservices
            on the backend. My journey started from a genuine curiosity
            about how things are built on the web — and that curiosity turned
            into a career shipping real products that people use every day.
          </p>
          <p className="aboutme-body">
            From specialized marketplaces and healthcare platforms to mobile
            utility apps, I thrive at the intersection of clean architecture
            and great user experience. I care deeply about performance,
            scalability, and writing code that future-me will still understand.
          </p>

          {/* Highlights */}
          <ul className="aboutme-highlights">
            {highlights.map((h) => (
              <li key={h.text} className="aboutme-highlight-item">
                <span className="highlight-emoji">{h.emoji}</span>
                <span>{h.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

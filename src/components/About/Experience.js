import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Full Stack Developer",
    company: "VSIT",
    date: "Jul 2025 – Aug 2026",
    location: "Remote",
    description: [
      "Built AI-powered features by integrating LLM APIs into existing Java Spring Boot and React applications, improving access to engineering knowledge and workflows.",
      "Developed RAG pipelines using PostgreSQL, pgvector, and embeddings to retrieve relevant technical documentation and troubleshooting information.",
      "Engineered multi-step AI agent workflows using LangChain, LangGraph, and MCP, connecting LLMs with internal services through controlled tool interactions.",
      "Developed Python backend components and React/TypeScript interfaces, implementing approval workflows, role-based access, and audit logging for secure AI-assisted operations.",
    ],
    tech: ["Java", "Spring Boot", "Python", "Docker", "TypeScript", "MCP", "PostgreSQL", "pgvector"],
  },
  {
    title: "Student Web Developer",
    company: "Missouri S&T — MAKE Lab",
    date: "Jan 2024 – May 2025",
    location: "Rolla, Missouri",
    description: [
      "Developed the MAKE Lab website using React.js and Spring Boot, with MySQL hosted on AWS RDS and application deployment through AWS EC2 and Amplify.",
      "Built lab resource browsing, student authentication, appointment booking, and automated training assessments to manage equipment access.",
      "Implemented API rate limiting using Spring AOP and configured Docker and GitHub Actions CI/CD pipelines to automate builds, testing, and deployments.",
    ],
    tech: ["React", "Spring Boot", "MySQL", "AWS RDS", "AWS EC2", "Docker", "GitHub Actions"],
  },
  {
    title: "Software Developer",
    company: "Wipro",
    date: "Nov 2021 – Jul 2023",
    location: "Hyderabad, India",
    description: [
      "Developed an Android application using Java to generate, scan, and validate 10,000+ QR codes for physical product keys and company assets, reducing manual effort.",
      "Contributed to a Learning Analytics Dashboard using React.js and Spring Boot, developing REST APIs and integrating PostgreSQL and MongoDB.",
      "Developed backend automation using scheduled jobs and REST APIs to streamline recurring tasks and support application workflows.",
      "Supported application deployment and CI/CD using Docker Compose, Jenkins, and AWS EC2.",
    ],
    tech: ["Java", "Android", "Spring Boot", "React", "PostgreSQL", "MongoDB", "Docker", "Jenkins", "AWS"],
  },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const ExperienceSection = () => {
  return (
    <section>
      <h1 className="project-heading">
        Professional <strong className="purple"> Experience</strong>
      </h1>

      <motion.div
        className="experience-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        variants={container}
      >
        {experiences.map((exp, index) => (
          <motion.div className="experience-card" key={index} variants={cardVariant}>
            <h3 className="experience-role">{exp.title}</h3>
            <p className="experience-company">
              {exp.company}{" — "}
              <span className="experience-date">{exp.date}</span>
            </p>
            <ul className="experience-bullets">
              {exp.description.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>
            <div>
              {exp.tech.map((tech, i) => (
                <span className="tech-badge" key={i}>
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ExperienceSection;

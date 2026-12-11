import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";

// Project images
import testcase from "../../Assets/Projects/testcase.png";
import news from "../../Assets/Projects/news.png";
import aichef from "../../Assets/Projects/aichef.png";
import android from "../../Assets/Projects/android.png";
import makelab from "../../Assets/Projects/makelab.png";
import customer from "../../Assets/Projects/Customer.jpg";
import autojobs from "../../Assets/Projects/jobsauto.png";
import ollama from "../../Assets/Projects/ollama.png";


function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          Recent <strong className="purple">Projects</strong>
        </h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
          Here are some of the projects I've worked on.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>


          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={autojobs}
              isBlog={false}
              title="Automated Job Application System"
              ghLink="https://github.com/sairajaggani/AutomateJobMail"
              description="Built an AI-powered job application platform that analyzes job descriptions, selects relevant resume versions, and generates tailored cover letters and recruiter emails using LLMs. Integrated Gmail API for application outreach and developed a web-based pipeline manager with batch processing, reducing application preparation time from 15 minutes to under 60 seconds."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={aichef}
              isBlog={false}
              title="AI Fridge Chef"
              description="Built an AI-powered recipe generator using React, Flask, and Google Gemini API. Users can enter available ingredients to generate personalized recipes with step-by-step instructions, explore multimodal AI capabilities, and save favorite recipes for later."
              ghLink="https://github.com/sairajaggani/AI-Fridge-Chef"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={ollama}
              isBlog={false}
              title="Local LLM Coding Agent"
              description="Fully offline AI coding agent using Ollama and the open-source Qwen 14B model to generate boilerplate code and automatically write and execute unit and integration tests. Zero external API dependency, designed for rapid scaffolding and test coverage generation."
               />
          </Col>

       

      
          

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={news}
              isBlog={false}
              title="Fast & Facts — Online Newspaper"
              description="Full-stack MERN application where users can publish and read articles. Features admin dashboard, user authentication, CRUD operations, live search, and real-time news via NewsAPI."
              ghLink="https://github.com/sairajaggani/FAST-AND-FACTS--NEWSPAPER"
              demoLink="https://fast-and-facts-newspaper.netlify.app/"
            />
          </Col>


          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={android}
              isBlog={false}
              title="Password Encryption App"
              description="Android application for encrypting and securely storing user passwords using AES-256 encryption and biometric lock. Zero-knowledge local architecture — all data encrypted at rest, no cloud sync."
              ghLink="https://github.com/sairajaggani/PasswordManager"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={customer}
              isBlog={false}
              title="Customer Segmentation"
              description="Used machine learning (K-Means, RFM) to segment customers for targeted marketing. Built using Python, Pandas, and scikit-learn with visualizations in Matplotlib."
              ghLink="https://github.com/sairajaggani/customer-segmentation"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;

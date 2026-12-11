import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import myImg from "../../Assets/profile.jpg";
import Tilt from "react-parallax-tilt";
import Type from "./Type";
import WhatIDo from "./WhatIDo";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn, FaGraduationCap } from "react-icons/fa";
import { SOCIAL_LINKS, EDUCATION } from "../../config/constants";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const itemRight = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut", delay: 0.2 } },
};

function Home2() {
  return (
    <Container fluid className="home-about-section" id="home">
      <Container className="home-content">
        <Row className="align-items-center">
          <Col md={7} className="home-header">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={container}
            >
              <motion.h1 className="heading" variants={item}>
                Hi There!{" "}
                <span className="wave" role="img" aria-label="waving hand">
                  👋🏻
                </span>
              </motion.h1>

              <motion.h1 className="heading-name" variants={item}>
                I'M
                <strong className="main-name"> SAI RAJ AGGANI</strong>
              </motion.h1>

              <motion.div className="typewriter-wrapper" variants={item}>
                <Type />
              </motion.div>

              <motion.div className="hero-cta-row" variants={item}>
                
             
                <button
                  className="hero-cta-btn hero-cta-primary"
                  onClick={() =>
                    document
                      .getElementById("projects")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  View Projects
                </button>
                <a
                  href={SOCIAL_LINKS.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-cta-btn hero-cta-secondary"
                >
                  <FaLinkedinIn /> Connect
                </a>
              </motion.div>
            </motion.div>
          </Col>

          <Col md={5} className="d-flex justify-content-center" style={{ paddingBottom: 20 }}>
            <motion.div initial="hidden" animate="visible" variants={itemRight}>
              <Tilt>
                <img
                  src={myImg}
                  className="img-fluid"
                  alt="Sai Raj Aggani — Full Stack Developer"
                  style={{ maxHeight: "450px", borderRadius: "12px" }}
                />
              </Tilt>
            </motion.div>
          </Col>
        </Row>
      </Container>

      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
    I turn ideas into products through code. I enjoy building intuitive applications,
     solving complex problems, and exploring what's next in technology.
      <b className="purple">Always curious. Always building. Always learning.</b>
              <br />
              <br />My journey in tech covers from
              <i>
                <b className="purple">  full-stack development to AI-powered automation </b> and mobile applications
           
              </i>
              <br />
              <br />
              I enjoy engineering  
              <i>
                <b className="purple"> secure, scalable, and reliable solutions </b>
              that turn complex challenges into {" "}
                <b className="purple">meaningful products.</b>
              </i>
              <br />
              <br />
              Outside of writing code, I'm always{" "}
              <b className="purple">experimenting with new ideas, exploring emerging technologies </b> and
              <i>
                <b className="purple"> finding better ways to build things.</b>
              </i>
              &nbsp;  
            </p>

            <div className="intro-education">
              <FaGraduationCap className="intro-education-icon" />
              <div>
                <span className="intro-education-degree">{EDUCATION.degree}</span>
                <span className="intro-education-school">
                  {EDUCATION.school} · {EDUCATION.date}
                </span>
                
              </div>
              
            </div>
            <div className="intro-education">
              <FaGraduationCap className="intro-education-icon" />
              <div>
                <span className="intro-education-degree">{EDUCATION.degree1}</span>
                <span className="intro-education-school">
                  {EDUCATION.school1} · {EDUCATION.date1}
                </span>
                
              </div>
              
            </div>
          </Col>

          <Col md={4} className="wid-col">
            <WhatIDo />
          </Col>
        </Row>

        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="GitHub Profile"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href={SOCIAL_LINKS.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedinIn />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;

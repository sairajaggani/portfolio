import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Software Developer, Spring Boot, MERN, Python, RAG, AI Agents, AWS, Mobile App Development",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 60,
        pauseFor: 2000,

      }}
      
    />
  );
}

export default Type;

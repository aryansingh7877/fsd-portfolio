import { useState } from "react";
import "./Projects.css";

const projects = [
  {
    title: "StageCrew",
    description:
      "An AI-powered platform connecting event organizers with skilled crew members. Built with modern UI, animations, and responsive layouts.",
    tech: "React • Vite • CSS • GSAP",
    image1: "/project1-1.png",
    image2: "/project1-2.png",
  },
  {
    title: "IntiVerse",
    description:
      "AI Interview preparation platform with resume analysis and personalized interview guidance.",
    tech: "React • Firebase • Gemini API",
    image1: "/project2-1.png",
    image2: "/project2-2.png",
  },
  {
    title: "Portfolio",
    description:
      "Creative portfolio inspired by sketchbook aesthetics with smooth animations and unique interactions.",
    tech: "React • GSAP • CSS",
    image1: "/project3-1.png",
    image2: "/project3-2.png",
  },
];

export default function Projects() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % projects.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const project = projects[current];

  return (
    <section className="projects">

      <button className="arrow left" onClick={prev}>
        ❮
      </button>

      <div className="card">

        <div className="images">

          <img src={project.image1} alt="" />

          <img src={project.image2} alt="" />

        </div>

        <div className="content">

          <h2>{project.title}</h2>

          <p>{project.description}</p>

          <h4>{project.tech}</h4>

          <div className="buttons">

            <button>Live Demo</button>

            <button>GitHub</button>

          </div>

        </div>

      </div>

      <button className="arrow right" onClick={next}>
        ❯
      </button>

    </section>
  );
}
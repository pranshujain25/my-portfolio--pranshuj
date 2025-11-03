import React from 'react';

// Data for your projects
const projectData = [
  {
    title: "Art Gallery Website",
    description: "Built a full-stack web platform for online artwork sales; boosted user engagement by 50% with intuitive UI/UX and an optimized purchase flow.",
    tech: ["Flask", "MongoDB", "Python", "JavaScript"],
    github: "#", // Add your GitHub link here
    live: "#" // Add your live demo link here
  },
  {
    title: "Virtual Mouse",
    description: "Developed a gesture-controlled mouse using Python & OpenCV; achieved 85% accuracy and reduced navigation time by 40%.",
    tech: ["Python", "OpenCV"],
    github: "#",
    live: "#"
  },
  {
    title: "Gun Detection System",
    description: "Created a real-time surveillance tool using OpenCV & Haar Cascade; enabled instant alerts and improved response time in security scenarios.",
    tech: ["Python", "OpenCV", "Haar Cascade"],
    github: "#",
    live: "#"
  },
  {
    title: "Emergency SOS System (In Progress)",
    description: "Designing a motion-detection alert system with 92% accuracy; ensures quick emergency communication for enhanced safety.",
    tech: ["Python", "OpenCV", "Motion Detection"],
    github: "#",
    live: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i> Code
              </a>
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <i className="fas fa-external-link-alt"></i> Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
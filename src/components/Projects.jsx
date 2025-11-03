import React from 'react';

const Projects = () => {
  return (
    <section id="projects">
      <h2>My Projects</h2>
      {/* Add your project details here */}
      <div className="project-card">
        <h3>Project Title 1</h3>
        <p>A short, compelling description of your project.</p>
        <a href="#">Live Demo</a> | <a href="#">GitHub</a>
      </div>
    </section>
  );
};

export default Projects;
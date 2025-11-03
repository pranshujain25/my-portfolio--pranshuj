import React from 'react';

const Skills = () => {
  return (
    <section id="skills">
      <h2>My Technical Skills</h2>
      <div className="skills-container">
        <div className="skill-category">
          <h3>Technical</h3>
          <ul>
            <li>Python</li>
            <li>HTML & CSS</li>
            <li>JavaScript</li>
            <li>PHP</li>
            <li>MySQL & NoSQL</li>
            <li>Git</li>
            <li>Flask & Django</li>
            <li>NumPy & Pandas</li>
          </ul>
        </div>
        <div className="skill-category">
          <h3>Other</h3>
          <ul>
            <li>Data Structures & Algorithms</li>
            <li>Object-Oriented Programming (OOP)</li>
            <li>Operating Systems</li>
          </ul>
        </div>
        <div className="skill-category">
          <h3>Business & Management</h3>
          <ul>
            <li>Problem-Solving</li>
            <li>Data Analysis</li>
            <li>Team Leadership</li>
            <li>Multi-tasking</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
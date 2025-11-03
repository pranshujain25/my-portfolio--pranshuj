import React from 'react';

const About = () => {
  return (
    <section id="about">
      <h2>About Me</h2>
      <div className="about-container">
        <div className="about-section">
          <h3>Education</h3>
          <p><strong>Bachelor of Technology in Computer Science & Engineering</strong></p>
          <p>Jain University, Bangalore | 2022 – 2026</p>
          <p>CGPA: 7.25/10</p>
        </div>
        <div className="about-section">
          <h3>Certifications</h3>
          <ul>
            <li>Cybersecurity for Everyone - Coursera</li>
            <li>Python Basics - Coursera</li>
            <li>Google UX Design - Coursera</li>
            <li>CBAP Certification Business Analysis Training - Coursera</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
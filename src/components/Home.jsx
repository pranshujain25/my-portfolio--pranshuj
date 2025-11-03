// src/components/Home.jsx

import React from 'react';
// The key is this import statement. We are telling JavaScript to load the image.
import profilePic from '../assets/profile-pic.jpg'; 

const Home = () => {
  return (
    <section id="home">
      <div className="home-container">
        <div className="home-text">
          <h1>Pranshu Jain</h1>
          <p className="subtitle">B.Tech Computer Science Student | Full-Stack Developer</p>
          <p className="summary">
            Ambitious and driven student with strong programming and problem-solving skills, experienced in delivering results on complex projects.
          </p>
          <a href="#projects" className="cta-button">View My Work</a>
        </div>
        <div className="home-image">
          {/* We use the 'profilePic' variable we created in the import */}
          <img src={profilePic} alt="A portrait of Pranshu Jain" className="profile-picture" />
        </div>
      </div>
    </section>
  );
};

export default Home;
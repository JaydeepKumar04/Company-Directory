// src/components/About.js
import React from "react";
import "./About.css"; // optional for styling

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <h1>About This Project</h1>
        <p>
          <strong>Find Company</strong> is a platform designed to help users
          discover and learn about top Indian companies across various
          industries and locations. Whether you’re a job seeker, investor, or
          researcher, this site allows you to search, filter, and explore
          businesses efficiently.
        </p>

        <h2>Features</h2>
        <ul>
          <li>🔍 Search companies by name, location, and industry.</li>
          <li>🏢 View all companies in an organized card layout.</li>
          <li>📊 Sort data by company name, ID, or industry.</li>
          <li>📱 Fully responsive design for desktop and mobile.</li>
        </ul>

        <h2>Our Mission</h2>
        <p>
          We aim to simplify access to company information by providing a clean,
          intuitive interface and reliable data. This platform was built using
          <strong> React, JSON data, and modern web technologies</strong>.
        </p>

        <footer className="about-footer">
          <p>
            © {new Date().getFullYear()} Find Company | Built by
            <span> Jaydeep Kumar</span>
          </p>
        </footer>
      </div>
    </section>
  );
};

export default About;

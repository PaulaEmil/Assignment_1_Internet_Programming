import React from "react";
import "./styles.css";

import img1 from "./image1.jpg";
import img191622 from "./Screenshot 2025-11-21 191622.png";
import img191644 from "./Screenshot 2025-11-21 191644.png";
import img191704 from "./Screenshot 2025-11-21 191704.png";
import img191731 from "./Screenshot 2025-11-21 191731.png";

export default function App() {
  return (
    <div className="page">
      <div className="hero-div">
        <img src={img1} alt="Hero Banner" className="hero-img" />
        <div className="hero-overlay">
          <h1>Learn more, spend less — Black Friday Sale</h1>
          <p>Sitewide savings on thousands of courses. Ends Nov 28.</p>
          <button className="btn">Get Started</button>
        </div>
      </div>

      <h2 className="section-title">Learn essential career and life skills</h2>
      <p className="section-subtitle">
        Udemy helps you build in-demand skills fast and advance your career.
      </p>

      <div className="category-grid">
        <div className="card">
          <a href="https://example.com/it-certifications">
            <img src={img191622} alt="IT Certifications" className="card-img" />
          </a>
        </div>

        <div className="card">
          <a href="https://example.com/generative-ai">
            <img src={img191644} alt="Generative AI" className="card-img" />
          </a>
        </div>

        <div className="card">
          <a href="https://example.com/excel">
            <img src={img191704} alt="Excel" className="card-img" />
          </a>
        </div>
      </div>

      <img src={img191731} alt="Ai era" className="ai-era" />
    </div>
  );
}

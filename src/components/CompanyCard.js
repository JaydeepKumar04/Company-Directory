import React, { useEffect, useState } from "react";
import { FaIndustry, FaMapMarkerAlt, FaBuilding } from "react-icons/fa";
import companiesData from "../data/companies.json"; // adjust path for JSON
import "./CompanyCard.css"; // CSS file inside same folder

function CompanyCard() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    setCompanies(companiesData.companies || companiesData);
  }, []);

  return (
    <div className="company-page">
      {/* HEADER */}
      {/* <header className="header">
        <div className="logo">
          <FaIndustry className="logo-icon" />
          <span>Find Company</span>
        </div>
        <nav className="navbar">
          <a href="/">Home</a>
          <a href="/companies" className="active">
            Companies
          </a>
          <a href="#about">About</a>
        </nav>
      </header> */}

      {/* COMPANY CARDS */}
      <section className="company-card-section">
        <h1>All Registered Companies</h1>
        <div className="company-grid">
          {companies.map((c) => (
            <div key={c.id} className="company-card">
              <div className="card-header">
                <FaBuilding className="card-icon" />
                <h3>{c.name}</h3>
              </div>
              <p>
                <FaIndustry /> {c.industry}
              </p>
              <p>
                <FaMapMarkerAlt /> {c.location}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default CompanyCard;


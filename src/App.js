import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import { FaSearch, FaIndustry, FaArrowUp, FaArrowDown } from "react-icons/fa";
import companiesData from "./data/companies.json";
import CompanyCard from "./components/CompanyCard";
import About from "./components/About";

function App() {
  const [companyName, setCompanyName] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [showTable, setShowTable] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [companies, setCompanies] = useState([]);

  const itemsPerPage = 9;

  useEffect(() => {
    setCompanies(companiesData.companies || companiesData);
  }, []);

  const locations = [...new Set(companies.map((c) => c.location))];
  const industries = [...new Set(companies.map((c) => c.industry))];

  const handleSearch = () => {
    const results = companies.filter((c) => {
      const matchName = companyName
        ? c.name.toLowerCase().includes(companyName.toLowerCase())
        : true;
      const matchLocation = selectedLocation
        ? c.location === selectedLocation
        : true;
      const matchIndustry = selectedIndustry
        ? c.industry === selectedIndustry
        : true;
      return matchName && matchLocation && matchIndustry;
    });

    setFiltered(results);
    setShowTable(true);
    setCurrentPage(1);
  };

  const sortTable = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sorted = [...filtered].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setFiltered(sorted);
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <Router>
      <div className="App">
        {/* HEADER */}
        <header className="header">
          <div className="logo">
            <FaIndustry className="logo-icon" />
            <span>Find Company</span>
          </div>
          <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/companies">Companies</Link>
            <Link to="/about">About</Link>
          </nav>
        </header>

        {/* ROUTES */}
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <section className="hero">
                <h1>Discover Top Indian Companies</h1>
                <div className="search-bar">
                  <input
                    type="text"
                    placeholder="Enter company name..."
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />

                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                  >
                    <option value="" disabled>
                      Select Location
                    </option>
                    {locations.map((loc, i) => (
                      <option key={i} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                  >
                    <option value="">Select Industry</option>
                    {industries.map((ind, i) => (
                      <option key={i} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>

                  <button onClick={handleSearch}>
                    <FaSearch /> Search
                  </button>
                </div>

                {/* TABLE SECTION */}
                {showTable && (
                  <section className="table-section">
                    <h2>Search Results</h2>
                    <table>
                      <thead>
                        <tr>
                          <th onClick={() => sortTable("id")}>
                            ID{" "}
                            {sortConfig.key === "id" &&
                              (sortConfig.direction === "asc" ? (
                                <FaArrowUp />
                              ) : (
                                <FaArrowDown />
                              ))}
                          </th>
                          <th onClick={() => sortTable("name")}>
                            Company Name{" "}
                            {sortConfig.key === "name" &&
                              (sortConfig.direction === "asc" ? (
                                <FaArrowUp />
                              ) : (
                                <FaArrowDown />
                              ))}
                          </th>
                          <th onClick={() => sortTable("industry")}>
                            Industry{" "}
                            {sortConfig.key === "industry" &&
                              (sortConfig.direction === "asc" ? (
                                <FaArrowUp />
                              ) : (
                                <FaArrowDown />
                              ))}
                          </th>
                          <th onClick={() => sortTable("location")}>
                            Location{" "}
                            {sortConfig.key === "location" &&
                              (sortConfig.direction === "asc" ? (
                                <FaArrowUp />
                              ) : (
                                <FaArrowDown />
                              ))}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItems.length > 0 ? (
                          currentItems.map((c) => (
                            <tr key={c.id}>
                              <td>{c.id}</td>
                              <td>{c.name}</td>
                              <td>{c.industry}</td>
                              <td>{c.location}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="4" className="no-results">
                              No companies found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>

                    {filtered.length > itemsPerPage && (
                      <div className="pagination">
                        <button
                          onClick={() => goToPage(currentPage - 1)}
                          disabled={currentPage === 1}
                        >
                          Prev
                        </button>
                        {[...Array(totalPages)].map((_, i) => (
                          <button
                            key={i}
                            onClick={() => goToPage(i + 1)}
                            className={currentPage === i + 1 ? "active" : ""}
                          >
                            {i + 1}
                          </button>
                        ))}
                        <button
                          onClick={() => goToPage(currentPage + 1)}
                          disabled={currentPage === totalPages}
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </section>
                )}
              </section>
            }
          />

          {/* Companies Page */}
          <Route path="/companies" element={<CompanyCard />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

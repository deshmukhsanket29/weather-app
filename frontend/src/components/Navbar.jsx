import React from "react";

const Navbar = ({ city, setCity, handleSearch, handleKeyPress }) => {
  return (
    <div className="header-search">
      <div className="glass-search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search city..."
        />
        <button onClick={() => handleSearch()} aria-label="Search">
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Navbar;

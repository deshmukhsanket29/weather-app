import React from "react";

const History = ({ history, onSearch }) => {
  if (!history || history.length === 0) return null;

  return (
    <section className="history-section">
      <div className="history-header">
        <h3 className="history-title">Recent Searches</h3>
      </div>
      <div className="history-scroll">
        <div className="history-cards">
          {history.slice(0, 8).map((item, index) => (
            <button
              key={index}
              className="history-card glass-panel"
              onClick={() => onSearch(item)}
            >
              <span className="history-card-icon">📍</span>
              <span className="history-card-text">{item}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default History;

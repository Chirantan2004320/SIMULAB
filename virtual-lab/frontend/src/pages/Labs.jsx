import React from "react";
import { useNavigate } from "react-router-dom";
import { labs } from "../data/Labsdata.js";
import "./Lab.css";

const Labs = () => {
  const navigate = useNavigate();

  return (
    <div className="labs-container">
      <h1>Virtual Labs</h1>

      <div className="labs-grid">
        {Object.entries(labs).map(([labKey, lab]) => (
          <div key={labKey} className="lab-card">
            <h2>{lab.title}</h2>
            <p>{lab.description}</p>

            <button
              onClick={() => navigate(`/labs/${labKey}`)}
            >
              Open Lab
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Labs;
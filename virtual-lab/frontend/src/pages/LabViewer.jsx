import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { labs } from "../data/Labsdata.js";

const LabViewer = () => {
  const { labId } = useParams();
  const navigate = useNavigate();

  const lab = labs[labId];

  if (!lab) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Lab not found
      </h2>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>{lab.title}</h1>
      <p>{lab.description}</p>

      <h3>Experiments</h3>

      {lab.experiments.map((exp) => (
        <div key={exp.id} style={{ margin: "20px 0" }}>
          <h4>{exp.name}</h4>
          <p>{exp.description}</p>

          <button
            onClick={() =>
              navigate(`/labs/${labId}/${exp.id}`)
            }
          >
            Start Experiment
          </button>
        </div>
      ))}
    </div>
  );
};

export default LabViewer;
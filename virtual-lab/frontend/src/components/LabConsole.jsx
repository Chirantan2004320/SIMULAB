import React from "react";

const LabConsole = ({ logs }) => {
  return (
    <div
      style={{
        background: "#0f172a",
        color: "#22c55e",
        padding: "15px",
        height: "300px",
        overflowY: "auto",
        borderRadius: "8px",
        fontFamily: "monospace"
      }}
    >
      <h3>Console Output</h3>

      {logs.length === 0 && (
        <p>No operations yet...</p>
      )}

      {logs.map((log, index) => (
        <div key={index}>{"> " + log}</div>
      ))}
    </div>
  );
};

export default LabConsole;
import React from "react";
import LabConsole from "./LabConsole.jsx";
import "./LabLayout.css";

const LabLayout = ({
  title,
  theory,
  logs,
  code,
  activeLine,
  children,
}) => {
  return (
    <div className="lab-container">

      {/* LEFT — THEORY */}
      <div className="lab-theory">
        <h2>{title}</h2>
        <p>{theory}</p>
      </div>

      {/* CENTER — SIMULATOR */}
      <div className="lab-simulator">
        {children}

        {/* ✅ CODE EXECUTION PANEL */}
        {code && (
          <div className="code-panel">
            <h3>Algorithm Execution</h3>

            {code.map((line, index) => (
              <div
                key={index}
                className={
                  index === activeLine
                    ? "code-line active"
                    : "code-line"
                }
              >
                {index + 1}. {line}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT — OUTPUT CONSOLE */}
      <div className="lab-output">
        <h3>Execution Log</h3>
        <LabConsole logs={logs} />
      </div>

    </div>
  );
};

export default LabLayout;
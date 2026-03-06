import React, { useState } from "react";
import "../../styles/experiment.css";

const StackExperiment = ({
  stack,
  topIndex,
  onPush,
  onPop,
  onStep,
  onUndo,
  onRun,
  onPause,
  onReset,
  isRunning,
  timelineMax,
  timelineValue,
  onTimelineChange,
  speed,
  onSpeedChange,
  ghostElement,
  setGhostElement
}) => {

  const [value, setValue] = useState("");

  return (
    <div className="simulator-main">

      {/* ================= CONTROLS ================= */}
      <div className="control-panel-vertical">

        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter value"
          className="input-box"
        />

        <button
          className="btn push"
          onClick={() => {
            if (!value) return;
            onPush(value);
            setValue("");
          }}
        >
          ▶ Push
        </button>

        <button className="btn pop" onClick={onPop}>
          ⬇ Pop
        </button>

        <button className="btn next" onClick={onStep}>
          ⏭ Step
        </button>

        <button
          className="btn next"
          onClick={isRunning ? onPause : onRun}
        >
          {isRunning ? "⏸ Pause" : "▶ Auto Run"}
        </button>

        <button className="btn reset" onClick={onReset}>
          Reset
        </button>

        {/* ================= TIMELINE ================= */}
        <div className="timeline-panel">
          <h4>Execution Timeline</h4>

          <input
            type="range"
            min="0"
            max={Math.max(timelineMax, 0)}
            value={timelineValue}
            onChange={(e) =>
              onTimelineChange(Number(e.target.value))
            }
            className="timeline-slider"
          />

          <div style={{ fontSize: "12px", opacity: 0.8 }}>
            Step: {timelineValue + 1}
          </div>
        </div>
      </div>

      {/* ================= STACK VISUAL ================= */}
      <div className="visualization-panel">
        <div className="stack-area">

          {/* TOP POINTER */}
          <div
            className="top-pointer"
            style={{
              bottom: `${Math.max(topIndex, 0) * 58 + 20}px`
            }}
          >
            TOP →
          </div>

          {/* STACK ITEMS */}
          {stack.slice().reverse().map((item, index) => (
            <div key={index} className="stack-item">
              {item.value}
            </div>
          ))}

          {/* ✅ GHOST ELEMENT (ANIMATION) */}
          {ghostElement?.active && (
            <div className="ghost-push">
              {ghostElement.value}
            </div>
          )}

        </div>
      </div>

    </div>
  );
};

export default StackExperiment;
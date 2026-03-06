import React from "react";

function PlayerControls({
  onRun,
  onStep,
  onPause,
  onReset,
  onUndo,
  onTimelineChange,
  isRunning,
  timelineMax = 0,
  timelineValue = 0,
  speed = 1000,
  onSpeedChange,
}) {
  return (
    <div className="mt-4 space-y-4">

      {/* ================= MAIN CONTROLS ================= */}
      <div className="flex flex-wrap gap-3">

        <button
          onClick={isRunning ? onPause : onRun}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          {isRunning ? "⏸ Pause" : "▶ Run"}
        </button>

        <button
          onClick={onStep}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          ⏭ Step
        </button>

        <button
          onClick={onUndo}
          className="px-4 py-2 bg-purple-500 text-white rounded"
        >
          ⏮ Undo
        </button>

        <button
          onClick={onReset}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          🔄 Reset
        </button>

      </div>

      {/* ================= TIMELINE ================= */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Execution Timeline
        </label>

        <input
          type="range"
          min="0"
          max={timelineMax}
          value={timelineValue}
          onChange={(e) =>
            onTimelineChange?.(Number(e.target.value))
          }
          className="w-full cursor-pointer"
        />
      </div>

      {/* ================= SPEED CONTROL ================= */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-semibold">
          Speed: {speed} ms
        </label>

        <input
          type="range"
          min="300"
          max="2000"
          step="100"
          value={speed}
          onChange={(e) =>
            onSpeedChange?.(Number(e.target.value))
          }
          className="w-full cursor-pointer"
        />
      </div>

    </div>
  );
}

export default PlayerControls;
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import StackExperiment from "../experiments/DSA/StackExperiment.jsx";
import { labs } from "../data/Labsdata.js";
import LabLayout from "../components/LabLayout.jsx";

import { runAlgorithmStep } from "../engine/AlgorithmEngine.js";
import { stackActions } from "../engine/actions.js";
import { STACK_PUSH_ALGO } from "../engine/algorithms/stackPush.js";
import { timeline } from "../engine/TimelineEngine.js";


/* ================= CODE VIEW ================= */

const STACK_CODE = [
  "push(value)",
  "check overflow",
  "top = top + 1",
  "stack[top] = value",
  "update visualization",
];

const experimentComponents = {
  StackExperiment,
};

function ExperimentRunner() {
  const { labId, expId } = useParams();

  const lab = labs[labId];
  const experiment = lab?.experiments.find(
    (exp) => exp.id === expId
  );

  /* ================= STATES ================= */

  const [logs, setLogs] = useState([]);
  const [stack, setStack] = useState([]);
  const [topIndex, setTopIndex] = useState(-1);

  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(-1);
  const [pendingValue, setPendingValue] = useState(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState(-1);
  const [speed, setSpeed] = useState(1000);
  const [ghostElement, setGhostElement] = useState(null);

  const [history, setHistory] = useState([]);
  const [historyPointer, setHistoryPointer] = useState(-1);

  /* ⭐ ENGINE STATE REF (single source of truth) */
  const execRef = useRef({});

  /* ================= LOGGER ================= */

  const addLog = (message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `${time} — ${message}`]);
  };

  /* ================= KEEP REF UPDATED ================= */

  useEffect(() => {
    execRef.current = {
      stack,
      topIndex,
      currentStep,
      pendingValue,
      activeLine,
    };
  });

 

  /* ================= SNAPSHOT (STABLE ✅) ================= */

  const saveSnapshotRef = useRef();

  useEffect(() => {
    saveSnapshotRef.current = () => {
      const snapshot = {
        stack: JSON.parse(
          JSON.stringify(execRef.current.stack)
        ),
        topIndex: execRef.current.topIndex,
        activeLine: execRef.current.activeLine,
        step: execRef.current.currentStep,
      };

      setHistory((prev) => [...prev, snapshot]);
      setHistoryPointer((prev) => prev + 1);
    };
  });

  /* ================= START PUSH ================= */

  const startPush = (value) => {
    if (!value) {
      addLog("⚠️ Enter value first");
      return;
    }

    timeline.pause();

    setPendingValue(value);
    setSteps(STACK_PUSH_ALGO);
    setCurrentStep(0);
    setActiveLine(0);

    setHistory([]);
    setHistoryPointer(-1);

    addLog(`▶ Starting PUSH(${value})`);
  };

  /* ================= STEP ENGINE ================= */

  const runStepRef = useRef();

  const runStep = useCallback(() => {
    const state = execRef.current;

    if (state.currentStep === -1 || steps.length === 0)
      return true;

    const result = runAlgorithmStep({
      stepIndex: state.currentStep,
      algorithm: steps,
      context: {
        stack: state.stack,
        pendingValue: state.pendingValue,
        setStack,
        setTopIndex,
        setGhostElement,
      },
      actions: stackActions,
      setActiveLine,
      addLog,
    });

    // ⭐ snapshot safely
    saveSnapshotRef.current?.();

    if (result.done) {
      setCurrentStep(-1);
      setSteps([]);
      setIsPlaying(false);
      setActiveLine(-1);
      setPendingValue(null);

      addLog("✅ Algorithm finished");
      return true;
    }

    setCurrentStep(result.nextStep);
    return false;
  }, [steps]);

  /* keep latest runStep */
  useEffect(() => {
    runStepRef.current = runStep;
  });

  /* ================= REGISTER TIMELINE ================= */

  useEffect(() => {
    timeline.setExecutor(() => runStepRef.current());
    return () => timeline.pause();
  }, []);

  /* ================= CONTROLS ================= */

  const handleStep = () => {
    setIsPlaying(false);
    timeline.next();
  };

  const handleRun = () => {
    setIsPlaying(true);
    timeline.play(speed);
  };

  const handlePause = () => {
    setIsPlaying(false);
    timeline.pause();
  };

  const handleReset = () => {
    timeline.reset();

    setStack([]);
    setTopIndex(-1);
    setLogs([]);
    setSteps([]);
    setCurrentStep(-1);
    setActiveLine(-1);
    setHistory([]);
    setHistoryPointer(-1);
    setPendingValue(null);
    setIsPlaying(false);
  };

  /* ================= TIMELINE JUMP ================= */

  const jumpToHistory = (index) => {
    if (!history[index]) return;

    const snapshot = history[index];

    setStack(snapshot.stack);
    setTopIndex(snapshot.topIndex);
    setActiveLine(snapshot.activeLine);
    setCurrentStep(snapshot.step);

    setHistoryPointer(index);
    setIsPlaying(false);

    addLog(`⏭ Jumped to step ${index + 1}`);
  };

  if (!experiment) return <h2>Experiment not found</h2>;

  const ExperimentComponent =
    experimentComponents[experiment.component];

  return (
    <LabLayout
      title={experiment.name}
      theory={experiment.theory}
      logs={logs}
      code={STACK_CODE}
      activeLine={activeLine}
    >
      <ExperimentComponent
        stack={stack}
        topIndex={topIndex}
        ghostElement={ghostElement}
        setGhostElement={setGhostElement}
        onPush={startPush}
        onStep={handleStep}
        onRun={handleRun}
        onPause={handlePause}
        onReset={handleReset}
        isRunning={isPlaying}
        timelineMax={history.length - 1}
        timelineValue={Math.max(historyPointer, 0)}
        onTimelineChange={jumpToHistory}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </LabLayout>
  );
}

export default ExperimentRunner;
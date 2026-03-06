export function runAlgorithmStep({
  stepIndex,
  algorithm,
  context,
  actions,
  setActiveLine,
  addLog
}) {
  if (stepIndex >= algorithm.length) return { done: true };

  const step = algorithm[stepIndex];

  // highlight code line
  setActiveLine(step.line);

  // log execution
  addLog?.(`Executing: ${step.action}`);

  // execute mapped action
  const actionFn = actions[step.action];

  if (actionFn) {
    actionFn(context, step);
  }

  return {
    done: false,
    nextStep: stepIndex + 1
  };
}
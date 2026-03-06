export const STACK_PUSH_ALGO = [
  {
    line: 0,
    log: "Start PUSH operation",
  },
  {
    line: 1,
    log: "Checking overflow",
  },
  {
    line: 2,
    log: "Incrementing TOP",
  },
  {
    line: 3,
    action: "pushValue",   // ⭐ MUST MATCH actions.js
  },
  {
    line: 4,
    log: "Updating visualization",
  }
];
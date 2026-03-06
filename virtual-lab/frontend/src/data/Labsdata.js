// src/data/labsData.js

export const labs = {
  dsa: {
    title: "Data Structures Lab",
    description:
      "Learn core data structures through interactive simulations.",
    experiments: [
      {
        id: "stack",
        name: "Stack Simulation",
        description:
          "Understand LIFO behavior using push and pop operations.",
        component: "StackExperiment",
        theory:
          "A stack is a linear data structure that follows Last In First Out (LIFO). Elements are added using PUSH and removed using POP."
      }
    ]
  },

  dbms: {
    title: "Database Management Systems",
    description: "Practice database concepts.",
    experiments: [
      {
        id: "sql-basic",
        name: "Basic SQL Queries",
        description: "Run SELECT, INSERT and UPDATE queries.",
        component: null
      }
    ]
  },

  dtsp: {
    title: "Digital Signal Processing",
    description: "Signal analysis and transformations.",
    experiments: [
      {
        id: "signal-plot",
        name: "Signal Plotter",
        description: "Visualize digital signals.",
        component: null
      }
    ]
  },

  dvlsi: {
    title: "Digital VLSI Design",
    description: "Explore VLSI circuit concepts.",
    experiments: [
      {
        id: "logic-gates",
        name: "Logic Gate Simulator",
        description: "Simulate basic logic gates.",
        component: null
      }
    ]
  }
};
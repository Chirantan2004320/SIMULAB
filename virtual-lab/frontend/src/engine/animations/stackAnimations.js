

/* ================= PUSH ================= */

export const animatePush = ({
  value,
  setGhost,
  commitPush,
}) => {
  console.log("🚀 animatePush started");

  return new Promise((resolve) => {

    // show moving element
    setGhost({
      value,
      active: true,
    });

    setTimeout(() => {
      commitPush();     // add to real stack
      setGhost(null);   // remove ghost
      resolve();
    }, 600);
  });
};


/* ================= POP ================= */

export const animatePop = ({
  stackLength,
  setPopIndex,
  commitPop
}) => {

  console.log("🔥 animatePop started");

  return new Promise((resolve) => {

    if (stackLength === 0) {
      resolve();
      return;
    }

    // highlight TOP element
    setPopIndex(stackLength - 1);

    setTimeout(() => {
      commitPop();      // remove from stack
      setPopIndex(null);
      resolve();
    }, 500);
  });
};
import {
  animatePush,
  animatePop
} from "./animations/stackAnimations";

export const stackActions = {

  /* ================= PUSH ================= */
  pushValue: async (context) => {

    console.log("🎯 pushValue ACTION CALLED", context);

    if (!context) return;

    await animatePush({
      value: context.pendingValue,
      setGhost: context.setGhostElement,

      commitPush: () => {
        context.setStack(prev => [
          ...prev,
          { value: context.pendingValue }
        ]);

        context.setTopIndex(prev => prev + 1);
      }
    });
  },


  /* ================= POP ================= */
  popValue: async (context) => {

    console.log("🎯 popValue ACTION CALLED");

    if (!context || context.stack.length === 0) return;

    await animatePop({
      stackLength: context.stack.length,
      setPopIndex: context.setPopIndex,

      commitPop: () => {
        context.setStack(prev => prev.slice(0, -1));
        context.setTopIndex(prev => Math.max(prev - 1, -1));
      }
    });
  }
};
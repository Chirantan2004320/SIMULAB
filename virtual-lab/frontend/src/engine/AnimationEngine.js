// AnimationEngine.js
// ======================================
// GLOBAL ANIMATION QUEUE (UI animations)
// ======================================

let animationQueue = [];
let isAnimating = false;

/* ======================================
   PUBLIC: enqueue animation
   Used by stackAnimations.js
====================================== */
export function enqueueAnimation(animation) {
  animationQueue.push(animation);
  runNext();
}

/* ======================================
   INTERNAL RUNNER
====================================== */
async function runNext() {
  if (isAnimating || animationQueue.length === 0) return;

  isAnimating = true;

  const animation = animationQueue.shift();

  try {
    await animation();
  } catch (err) {
    console.error("Animation error:", err);
  }

  isAnimating = false;

  runNext();
}

/* ======================================
   OPTIONAL HELPERS (future safe)
====================================== */

export function clearAnimations() {
  animationQueue = [];
  isAnimating = false;
}
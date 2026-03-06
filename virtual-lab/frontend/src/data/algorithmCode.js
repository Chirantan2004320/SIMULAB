export const stackCode = [
  "push(x)",
  "{",
  "  if (TOP == MAX)",
  "     overflow",
  "  TOP = TOP + 1",
  "  stack[TOP] = x",
  "}",
  "",
  "pop()",
  "{",
  "  if (TOP == -1)",
  "     underflow",
  "  x = stack[TOP]",
  "  TOP = TOP - 1",
  "}"
];
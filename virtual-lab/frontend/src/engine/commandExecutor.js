export function executeStackCommand(command, stack) {
  const newStack = [...stack];

  if (command.startsWith("push")) {
    const value = command.match(/\((.*?)\)/)[1];
    newStack.push(value);
  }

  if (command.startsWith("pop")) {
    newStack.pop();
  }

  return newStack;
}
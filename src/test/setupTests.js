import "@testing-library/jest-dom";

// Optional: quiet down JSDOM "not implemented" errors for features you don't use
const origError = console.error;
console.error = (...args) => {
  if (typeof args[0] === "string" && args[0].includes("Not implemented:")) return;
  origError(...args);
};

module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/tests/setupTests.js"],
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  testMatch: ["<rootDir>/src/tests/**/*.test.(js|jsx)"],
  collectCoverageFrom: [
    "src/components/**/*.{js,jsx}",
    "src/pages/**/*.{js,jsx}",
    "src/services/**/*.{js,jsx}",
    "!src/main.jsx",
  ],
};

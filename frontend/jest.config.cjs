module.exports = {
  testEnvironment: "jsdom",
  maxWorkers: 1,
  testTimeout: 15000,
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
  coverageThreshold: {
    global: {
      statements: 85,
      branches: 75,
      functions: 80,
      lines: 85,
    },
  },
};

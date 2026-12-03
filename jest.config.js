const path = require('path');

module.exports = {
  testEnvironment: 'node',
  rootDir: 'src',
  restoreMocks: true,
  setupFilesAfterEnv: ['<rootDir>/jest-setup.js'],
  moduleNameMapper: {
    '^package-json:version$': '<rootDir>/__mocks__/package-json-version.ts',
  },
  transform: {
    '^.+\\.ts$': [
      'ts-jest',
      {
        tsconfig: path.resolve(__dirname, './tsconfig.test.json'),
      },
    ],
  },
  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100,
    },
  },
};

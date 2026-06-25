import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',

  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', {
      tsconfig: 'tsconfig.jest.json'
    }]
  },

    setupFilesAfterEnv: ['<rootDir>/src/features/weather/tests/setupTests.ts'],

  moduleNameMapper: {
    '\\.(css|scss|sass)$': 'identity-obj-proxy'
  },

  testPathIgnorePatterns: [
    '/node_modules/',
    '/e2e/'
  ]
};

export default config;
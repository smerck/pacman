export default {
  testEnvironment: 'jsdom',
  transform: {},
  collectCoverage: true,
  collectCoverageFrom: [
    'config.js',
    'entities.js',
    'audio.js',
    '!renderer.js',
    '!**/node_modules/**',
    '!**/vendor/**'
  ]
}; 
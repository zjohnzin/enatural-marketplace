module.exports = {
  testDir: './docs',
  testMatch: ['**/*cro*.spec.js'],
  timeout: 30000,
  use: {
    baseURL: 'http://127.0.0.1:8000',
    viewport: { width: 1280, height: 900 },
    trace: 'retain-on-failure'
  },
  webServer: {
    command: 'python -m http.server 8000',
    port: 8000,
    reuseExistingServer: true,
    timeout: 30000
  }
};

import { defineConfig, devices } from '@playwright/test';

const port = 4173;
const isCI = Boolean(process.env.CI);

export default defineConfig({
	testDir: './tests/integration',
	forbidOnly: isCI,
	fullyParallel: true,
	reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
	use: {
		baseURL: `http://localhost:${port}`,
		// The installed Chrome, so there is no browser to download
		channel: 'chrome',
		trace: 'retain-on-failure',
	},
	projects: [
		{ name: 'desktop', use: { ...devices['Desktop Chrome'] } },
		{
			name: 'mobile',
			testMatch: 'interactions.spec.mjs',
			use: { ...devices['Pixel 7'] },
		},
	],
	webServer: {
		command: 'node tests/server.mjs',
		env: { PORT: String(port) },
		port,
		reuseExistingServer: !isCI,
	},
});

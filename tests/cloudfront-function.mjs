import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

// CloudFront functions can't export anything, so the handler is read from there
export async function loadCloudFrontFunction() {
	const code = await readFile(new URL('../iac/functions.js', import.meta.url), 'utf8');

	return runInNewContext(`${code}; handler`);
}

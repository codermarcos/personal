// Serves dist like production does: the real CloudFront function rewrites the
// url, a missing file answers 404 with the home page and the texts are compressed.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync } from 'node:zlib';

import { loadCloudFrontFunction } from './cloudfront-function.mjs';

const port = Number(process.env.PORT ?? 4173);
const dist = fileURLToPath(new URL('../dist', import.meta.url));
const handler = await loadCloudFrontFunction();

const contentTypes = {
	'.css': 'text/css',
	'.gif': 'image/gif',
	'.html': 'text/html',
	'.ico': 'image/x-icon',
	'.jpg': 'image/jpeg',
	'.js': 'text/javascript',
	'.json': 'application/json',
	'.md': 'text/markdown; charset=utf-8',
	'.png': 'image/png',
	'.txt': 'text/plain; charset=utf-8',
	'.webp': 'image/webp',
	'.xml': 'application/xml',
};

async function findFile(url) {
	const { pathname } = new URL(url, 'http://localhost');
	const { uri } = handler({ request: { uri: decodeURIComponent(pathname) } });
	const file = uri === '/' ? '/index.html' : normalize(uri);

	try {
		return { body: await readFile(join(dist, file)), file, status: 200 };
	} catch {
		return { body: await readFile(join(dist, 'index.html')), file: '/index.html', status: 404 };
	}
}

createServer(async ({ url, headers }, response) => {
	const { body, file, status } = await findFile(url);
	const contentType = contentTypes[extname(file)] ?? 'application/octet-stream';
	const isText = /^text|json|xml/.test(contentType);
	const compress = isText && headers['accept-encoding']?.includes('br');

	response.writeHead(status, {
		'content-type': contentType,
		...(compress && { 'content-encoding': 'br' }),
	});
	response.end(compress ? brotliCompressSync(body) : body);
}).listen(port, () => console.log(`Listening on http://localhost:${port}`));

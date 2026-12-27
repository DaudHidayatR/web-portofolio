import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { extractInlineScriptHashes } from "../src/integrations/cloudflare-csp";

const DIST_DIR = join(import.meta.dir, "..", "dist");

async function listHtmlFiles(dirPath: string): Promise<string[]> {
	const entries = await readdir(dirPath, { withFileTypes: true });
	const files: string[] = [];

	for (const entry of entries) {
		const fullPath = join(dirPath, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await listHtmlFiles(fullPath)));
		} else if (entry.isFile() && entry.name.endsWith(".html")) {
			files.push(fullPath);
		}
	}

	return files;
}

describe("Cloudflare Pages security headers & CSP", () => {
	test("dist/_headers contains core security headers and strict CSP", async () => {
		const headersPath = join(DIST_DIR, "_headers");
		expect(existsSync(headersPath)).toBe(true);

		const headers = await readFile(headersPath, "utf8");
		expect(headers).toContain("Strict-Transport-Security:");
		expect(headers).toContain("X-Content-Type-Options: nosniff");
		expect(headers).toContain("X-Frame-Options: DENY");
		expect(headers).toContain(
			"Referrer-Policy: strict-origin-when-cross-origin",
		);
		expect(headers).toContain("Permissions-Policy:");

		const cspMatch = headers.match(/Content-Security-Policy:\s*(.+)/);
		expect(cspMatch).not.toBeNull();

		const csp = cspMatch?.[1] ?? "";
		expect(csp).toContain("frame-ancestors 'none'");
		expect(csp).toContain("object-src 'none'");
		expect(csp).toContain("base-uri 'self'");

		const scriptSrcMatch = csp.match(/script-src\s+([^;]+)/);
		expect(scriptSrcMatch).not.toBeNull();
		const scriptSrc = scriptSrcMatch?.[1] ?? "";
		expect(scriptSrc).not.toContain("'unsafe-inline'");
		expect(scriptSrc).not.toContain("'unsafe-eval'");
	});

	test("every inline executable script in dist HTML is allowlisted by SHA-256 hash", async () => {
		const headers = await readFile(join(DIST_DIR, "_headers"), "utf8");
		const scriptSrc =
			headers.match(
				/Content-Security-Policy:[^\n]*script-src\s+([^;\n]+)/,
			)?.[1] ?? "";

		const htmlFiles = await listHtmlFiles(DIST_DIR);
		expect(htmlFiles.length).toBeGreaterThan(0);

		for (const htmlFile of htmlFiles) {
			const html = await readFile(htmlFile, "utf8");
			const hashes = extractInlineScriptHashes(html);
			for (const hash of hashes) {
				expect(scriptSrc).toContain(hash);
			}
		}
	});

	test("externalized first-party scripts exist in dist/scripts", () => {
		expect(existsSync(join(DIST_DIR, "scripts", "theme-init.js"))).toBe(true);
		expect(existsSync(join(DIST_DIR, "scripts", "analytics.js"))).toBe(true);
	});
});

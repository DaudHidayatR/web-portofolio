import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";

const SCRIPT_TAG_PATTERN = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const SRC_ATTR_PATTERN = /\bsrc\s*=/i;
const JSON_LD_TYPE_PATTERN = /\btype\s*=\s*["']application\/ld\+json["']/i;

async function collectHtmlFiles(dirPath: string): Promise<string[]> {
	const entries = await readdir(dirPath, { withFileTypes: true });
	const files: string[] = [];

	for (const entry of entries) {
		const fullPath = join(dirPath, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await collectHtmlFiles(fullPath)));
		} else if (entry.isFile() && entry.name.endsWith(".html")) {
			files.push(fullPath);
		}
	}

	return files;
}

export function extractInlineScriptHashes(html: string): string[] {
	const hashes: string[] = [];

	for (const match of html.matchAll(SCRIPT_TAG_PATTERN)) {
		const attrs = match[1] ?? "";
		const body = match[2] ?? "";

		if (
			SRC_ATTR_PATTERN.test(attrs) ||
			JSON_LD_TYPE_PATTERN.test(attrs) ||
			body.trim().length === 0
		) {
			continue;
		}

		const digest = createHash("sha256").update(body, "utf8").digest("base64");
		hashes.push(`'sha256-${digest}'`);
	}

	return hashes;
}

export default function cloudflareCsp(): AstroIntegration {
	return {
		name: "cloudflare-csp-hashes",
		hooks: {
			"astro:build:done": async ({ dir, logger }) => {
				const outDir = fileURLToPath(dir);
				const headersPath = join(outDir, "_headers");
				const htmlFiles = await collectHtmlFiles(outDir);
				const hashSet = new Set<string>();

				for (const htmlFile of htmlFiles) {
					const html = await readFile(htmlFile, "utf8");
					for (const hash of extractInlineScriptHashes(html)) {
						hashSet.add(hash);
					}
				}

				const hashes = Array.from(hashSet).sort();
				const headersContent = await readFile(headersPath, "utf8");
				const scriptSrcPattern =
					/(Content-Security-Policy:[^\n]*\bscript-src\b[^;\n]*)/;

				if (!scriptSrcPattern.test(headersContent)) {
					throw new Error(
						"Could not locate script-src directive in dist/_headers Content-Security-Policy.",
					);
				}

				const updatedHeaders =
					hashes.length > 0
						? headersContent.replace(scriptSrcPattern, `$1 ${hashes.join(" ")}`)
						: headersContent;

				await writeFile(headersPath, updatedHeaders, "utf8");
				logger.info(
					`Injected ${hashes.length} inline script SHA-256 hash(es) into dist/_headers CSP.`,
				);
			},
		},
	};
}

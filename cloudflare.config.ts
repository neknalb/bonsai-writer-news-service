import { defineConfig } from "cf/config";
import * as entrypoint from "./src/main.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "news-service",
		compatibilityDate: "2026-12-17",
		entrypoint,
		domains: ["news.bonsai-writer.com"],
		workersDev: true,
		previewUrls: true,
		// observability: {
		// 	enabled: true,
		// 	logs: { enabled: true },
		// 	traces: { enabled: true, headSamplingRate: 0.05 },
		// 	issues: { enabled: true },
		// },
	},
});

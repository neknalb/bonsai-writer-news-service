import { expect, it } from "vite-plus/test";
import { loadNewsData } from "./news.service.ts";

it("loads Markdown news files into a map", async () => {
	const newsData = await loadNewsData();

	expect(newsData).toBeInstanceOf(Map);
	expect(newsData.size).toBeGreaterThan(0);

	for (const [date, news] of newsData) {
		expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
		expect(typeof news.title).toBe("string");
		expect(news.title.length).toBeGreaterThan(0);
		expect(typeof news.content).toBe("string");
	}
});

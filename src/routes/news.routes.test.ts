import { expect, it } from "vite-plus/test";
import { createNewsRoutes } from "./news.routes.ts";
import type { NewsOfADate } from "../services/news.service.ts";

// Mock data for tests
const mockData: Array<NewsOfADate> = [
	{
		date: "2024-01-01",
		title: "Mock Title 1",
		content: "Mock Content 1",
	},
	{
		date: "2024-04-02",
		title: "Mock Title 2",
		content: "Mock Content 2",
	},
];

type NewsResponse = {
	total: number;
	result: Array<NewsOfADate>;
};

it("returns all news ordered by date for `GET /` when there are news", async () => {
	const newsRoutes = createNewsRoutes(() => Promise.resolve(mockData));

	const response = await newsRoutes.request("/");
	const responseData = await response.json<NewsResponse>();

	expect(response.status).toBe(200);
	expect(responseData.total).toBe(2);
	expect(responseData.result.length).toBe(2);

	expect(responseData.result[0].title).toBe("Mock Title 1");
	expect(responseData.result[1].title).toBe("Mock Title 2");
});

it("returns correct structure (object) for `GET /` when there are news", async () => {
	const newsRoutes = createNewsRoutes(() => Promise.resolve(mockData));

	const response = await newsRoutes.request("/");
	const responseData = await response.json<NewsResponse>();

	expect(typeof responseData.total).toBe("number");
	expect(Array.isArray(responseData.result)).toBe(true);

	responseData.result.forEach((news) => {
		expect(typeof news.date).toBe("string");
		expect(typeof news.title).toBe("string");
		expect(typeof news.content).toBe("string");
	});
});

it("returns empty news response object for `GET /` when there are no news", async () => {
	const newsRoutes = createNewsRoutes(() => Promise.resolve([]));

	const response = await newsRoutes.request("/");
	const responseData = await response.json<NewsResponse>();

	expect(response.status).toBe(200);
	expect(responseData.total).toBe(0);
	expect(responseData.result.length).toBe(0);
});

it("returns 404 for /nonexistent", async () => {
	const newsRoutes = createNewsRoutes(() => Promise.resolve([]));
	const response = await newsRoutes.request("/nonexistent");

	expect(response.status).toBe(404);
});

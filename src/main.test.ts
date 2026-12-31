import app from "./main.ts";
// import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

it("returns basic API information for the root route", async () => {
	const response = await app.request("/");
    const data = await response.json();

	expect(response.status).toBe(200);
	expect(data).toStrictEqual({
		message: "News API",
		version: "1.0.0",
		endpoints: {
			"GET /news": "Get available news ordered by date",
		},
    });
});

it("returns 404 with correct error message for unknown routes", async () => {
    const response = await app.request("/nonexistent");
    const data = await response.json();

    expect(response.status).toBe(404);
    expect(data).toStrictEqual({
		error: "Route not found",
		message: "Use /news to get available news ordered by date",
	});
});

it("has CORS headers set up correctly", async () => {
	const response = await app.request("/");

	expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
	expect(response.headers.get("Access-Control-Allow-Methods")).toBe("GET");
	expect(response.headers.get("Access-Control-Allow-Headers")).toBe("Content-Type");
});

it("has CORS headers set up for /news route", async () => {
	const response = await app.request("/news");

	expect(response.headers.get("Access-Control-Allow-Origin")).toBe("*");
	expect(response.headers.get("Access-Control-Allow-Methods")).toBe("GET");
	expect(response.headers.get("Access-Control-Allow-Headers")).toBe("Content-Type");
});

// it('calls newsRoutes for route /news', async () => {
// TO BE IMPLEMENTED
// });

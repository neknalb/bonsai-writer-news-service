interface News {
	title: string;
	content: string;
}

export interface NewsOfADate extends News {
	date: string;
}

// Exported function for better testability
export async function getNewsData(): Promise<Map<string, News>> {
	console.log("call to getNewsData");
	return await loadNewsData();
}

export async function getAllNewsOrderedByDate(): Promise<Array<NewsOfADate>> {
	console.log("call to getAllNewsOrderedByDate");
	const theData = await getNewsData();
	console.log("received data: " + theData.size);
	return Array.from(theData.entries())
		.map(([date, entry]) => ({
			date,
			...entry,
		}))
		.sort((a, b) => (a.date > b.date ? -1 : 1));
}

const newsFiles = import.meta.glob<string>("../../data/*.md", {
	query: "?raw",
	import: "default",
	eager: true,
});

export async function loadNewsData(): Promise<Map<string, News>> {
	const newsData = new Map<string, News>();

	for (const [filePath, content] of Object.entries(newsFiles)) {
		const fileName = filePath.split("/").at(-1);

		if (!fileName?.endsWith(".md")) {
			continue;
		}

		const lines = content.split("\n");
		const title = lines[0]?.replace(/^#\s*/, "").trim() ?? "";
		const body = lines.slice(1).join("\n").trim();
		const date = fileName.slice(0, -".md".length);

		newsData.set(date, { title, content: body });
	}

	return newsData;
}

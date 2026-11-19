import { API_BASE_URL } from "@/constants";

export async function getBlogs() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/blogs`, {});
    if (!res.ok) {
      throw new Error("Failed to fetch blogs");
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching blogsss:", error);
    return [];
  }
}

export function unescapeMarkdown(str: string): string {
  return str
    .replace(/\\n/g, "\n") // fix escaped newlines
    .replace(/\\t/g, "\t") // fix escaped tabs (just in case)
    .trim();
}

export function extractTocItems(description: string): string[] {
  return description
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) =>
      line
        .replace(/^##\s+/, "") // remove "## "
        .replace(/\*\*/g, "") // remove bold markers
        .replace(/:$/, "") // remove trailing colon
        .trim(),
    );
}

export function extractKeyBenefits(description: string): string[] {
  const lines = description.split("\n");

  const startIndex = lines.findIndex((line) =>
    line.toLowerCase().includes("nutritional benefits"),
  );

  if (startIndex === -1) return [];

  const benefits: string[] = [];

  for (let i = startIndex + 1; i < lines.length; i++) {
    const line = lines[i].trim();

    // Stop at next heading
    if (line.startsWith("#")) break;

    // Match numbered list items like: 1. **Rich in Minerals**: ...
    const match = line.match(/^\d+\.\s+\*\*(.+?)\*\*/);
    if (match) {
      benefits.push(match[1].replace(/:$/, "").trim());
    }
  }

  return benefits;
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .replace(/\*\*/g, "") // remove bold markers
    .replace(/:$/, "") // remove trailing colon
    .trim()
    .replace(/\s+/g, "-") // spaces → hyphens
    .replace(/[^\w-]/g, ""); // remove special chars
}

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
export function readingTime(text: string) {
  return Math.ceil(text.replace(/[#*`_]/g, "").split(/\s+/).length / 200);
}

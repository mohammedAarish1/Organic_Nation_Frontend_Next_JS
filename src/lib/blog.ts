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

export function toSlug(text: string): string {
  return decodeURIComponent(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

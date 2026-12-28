// Reads every post in content/work. You add posts there, not here.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const folder = path.join(process.cwd(), "content", "work");

export type Post = {
  slug: string;
  title: string;
  date: string;
  label: string;
  summary: string;
  picture?: string;
  pictureText?: string;
  link?: string;
  linkText?: string;
  html: string;
};

function readPost(fileName: string): Post {
  const file = fs.readFileSync(path.join(folder, fileName), "utf8");
  const { data, content } = matter(file);

  for (const field of ["title", "date", "label", "summary"]) {
    if (!data[field]) {
      throw new Error(`content/work/${fileName} needs a "${field}" line.`);
    }
  }

  const date = new Date(data.date);
  if (Number.isNaN(date.getTime())) {
    throw new Error(
      `content/work/${fileName}: write the date like 2026-12-28.`,
    );
  }

  return {
    slug: fileName.replace(/\.md$/, ""),
    title: String(data.title),
    date: date.toISOString().slice(0, 10),
    label: String(data.label),
    summary: String(data.summary),
    picture: data.picture,
    pictureText: data.pictureText,
    link: data.link,
    linkText: data.linkText,
    html: marked.parse(content, { async: false }),
  };
}

// Newest first. Files that start with _ are not shown.
export function getPosts(): Post[] {
  return fs
    .readdirSync(folder)
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

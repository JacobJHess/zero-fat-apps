import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { unstable_noStore as noStore } from "next/cache";

const contentDirectory = path.join(process.cwd(), "content", "blog");

export interface PostMetadata {
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  keywords: string[];
  summary: string;
  slug: string;
  cluster: string;
}

export interface Post {
  metadata: PostMetadata;
  content: string;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  noStore();
  try {
    const directPath = path.join(contentDirectory, `${slug}.mdx`);
    if (fs.existsSync(directPath)) {
      const fileContents = fs.readFileSync(directPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        metadata: {
          ...data,
          slug: data.slug || slug,
        } as PostMetadata,
        content,
      };
    }

    const files = fs.readdirSync(contentDirectory).filter((f) => f.endsWith(".mdx"));
    for (const file of files) {
      const filePath = path.join(contentDirectory, file);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data, content } = matter(fileContents);
      if (data.slug === slug) {
        return {
          metadata: {
            ...data,
            slug,
          } as PostMetadata,
          content,
        };
      }
    }

    return null;
  } catch (error) {
    return null;
  }
}

export function getAllPostMetadata(): PostMetadata[] {
  noStore();
  if (!fs.existsSync(contentDirectory)) {
    return [];
  }

  const files = fs.readdirSync(contentDirectory);
  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const filePath = path.join(contentDirectory, file);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data } = matter(fileContents);
      
      return {
        ...data,
        slug: data.slug || slug,
      } as PostMetadata;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

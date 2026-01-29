import { getAllPostMetadata, type PostMetadata } from "./mdx";

export function getAllPosts(): PostMetadata[] {
  return getAllPostMetadata();
}

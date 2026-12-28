import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// The list of pages for Google. New posts are added by themselves.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/services/", "/work/", "/about/"].map((page) => ({
      url: siteUrl + page,
    })),
    ...getPosts().map((post) => ({
      url: `${siteUrl}/work/${post.slug}/`,
      lastModified: post.date,
    })),
  ];
}

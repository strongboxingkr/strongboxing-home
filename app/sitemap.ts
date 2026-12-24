import {postImages} from "@/lib/search-visibility";
import { branchSlugs } from "@/lib/branch-landing";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { MetadataRoute } from "next";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://strongboxing.kr";

  const routes = [
    "",
    "/blog",
    "/about",
    "/reservation",
    "/tools/boxing-calorie",
    ...branchSlugs.map((slug) => "/" + slug),
  ];

  const [posts] = await db.query<(RowDataPacket & { slug: string; thumbnail:string; content:string })[]>(`
    SELECT slug, thumbnail, content
    FROM homepage_posts
    WHERE branch_name IS NOT NULL AND branch_name != ''
      AND NOT (branch_name = '전체' AND category = '복싱정보')
    ORDER BY created_at DESC
  `);

  const staticRoutes = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    images: route==="" ? [baseUrl+"/images/home-hero-poster.webp?v=4"] : branchSlugs.some(s=>route==="/"+s)?[baseUrl+"/images/branches/search"+route+".jpg"]:undefined,
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : branchSlugs.some((slug) => route === "/" + slug) ? 0.9 : 0.8,
  }));

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${encodeURIComponent(post.slug)}`,
    images: postImages(post).map(url=>url.replaceAll("&","&amp;")),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
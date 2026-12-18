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
    "/reservation",
    "/tools/boxing-calorie",
    ...branchSlugs.map((slug) => "/" + slug),
  ];

  const [posts] = await db.query<(RowDataPacket & { slug: string })[]>(`
    SELECT slug
    FROM homepage_posts
    WHERE branch_name IS NOT NULL AND branch_name != ''
      AND NOT (branch_name = '전체' AND category = '복싱정보')
    ORDER BY created_at DESC
  `);

  const staticRoutes = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : branchSlugs.some((slug) => route === "/" + slug) ? 0.9 : 0.8,
  }));

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
export const dynamic = "force-dynamic";

import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET() {
  const baseUrl = "https://nyingkat.vercel.app";

  const urls = await prisma.url.findMany({
    select: { short: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
      <loc>${baseUrl}</loc>
      <priority>1.00</priority>
    </url>
    ${urls
      .map(
        (url) => `
    <url>
      <loc>${baseUrl}/${url.short}</loc>
      <lastmod>${url.createdAt.toISOString()}</lastmod>
      <priority>0.80</priority>
    </url>`
      )
      .join("")}
  </urlset>`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
    },
  });
}

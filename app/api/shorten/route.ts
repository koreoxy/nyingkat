import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { nanoid } from "nanoid";

const prisma = new PrismaClient();

function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    u.pathname = u.pathname !== "/" ? u.pathname.replace(/\/$/, "") : "/";
    return u.toString();
  } catch {
    return url;
  }
}

export async function POST(req: Request) {
  const { url } = await req.json();

  if (!url) {
    return NextResponse.json({ message: "URL diperlukan" }, { status: 400 });
  }

  const normalized = normalizeUrl(url);

  const existing = await prisma.url.findFirst({
    where: { original: normalized },
  });

  if (existing) {
    return NextResponse.json({
      message: "URL original sudah ada",
      short: existing.short,
    });
  }

  const short = nanoid(6);

  const data = await prisma.url.create({
    data: { original: normalized, short },
  });

  return NextResponse.json({
    message: "Berhasil membuat short URL baru",
    short: data.short,
  });
}

// app/[slug]/page.tsx
import { PrismaClient } from "@prisma/client";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export default async function RedirectPage({
  params,
}: {
  params: { slug: string };
}) {
  const urlData = await prisma.url.findUnique({
    where: { short: params.slug },
  });

  if (urlData?.original) {
    redirect(urlData.original);
  }

  return <h1>404 - Link Tidak Ditemukan</h1>;
}

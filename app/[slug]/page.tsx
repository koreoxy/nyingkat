import { PrismaClient } from "@prisma/client";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export default async function RedirectPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;

  const urlData = await prisma.url.findUnique({
    where: { short: slug },
  });

  if (urlData?.original) {
    redirect(urlData.original);
  }

  return <h1>404 - Link Tidak Ditemukan</h1>;
}

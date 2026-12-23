import { notFound } from "next/navigation";
import { getAllProgrammeSlugs, getProgrammeBySlug } from "@/app/data/programmes";
import { SHARE_IMAGE_SIZE, programmeShareCard, renderShareImage } from "@/app/lib/share-image";

export const alt = "Derivion programme";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

// One image per programme page, rendered at build time.
export function generateStaticParams() {
  return getAllProgrammeSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);
  if (!programme) notFound();

  return renderShareImage(programmeShareCard(programme));
}

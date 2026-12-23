import { SHARE_IMAGE_SIZE, renderShareImage } from "@/app/lib/share-image";

export const alt = "Derivion programmes";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage({
    kicker: "Programmes",
    title: "Curated for every stage of financial & digital capability",
    subtitle: "Literacy programmes, ISFT awards and ISFT Series certificates",
  });
}

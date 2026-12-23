import { SHARE_IMAGE_SIZE, renderShareImage } from "@/app/lib/share-image";

export const alt = "Derivion: financial literacy and trading education";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage({
    kicker: "Enabling trained risk",
    title: "Financial literacy & trading education",
    subtitle: "For children, teenagers and adults, plus online ISFT trading qualifications",
  });
}

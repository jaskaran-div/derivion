import { SHARE_IMAGE_SIZE, renderShareImage } from "@/app/lib/share-image";

export const alt = "About Derivion";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage({
    kicker: "About Derivion",
    title: "Empowering minds for modern markets & digital systems",
  });
}

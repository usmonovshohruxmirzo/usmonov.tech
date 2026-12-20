import {
  ogAlt as alt,
  ogContentType as contentType,
  ogSize as size,
  renderOgImage,
} from "@/lib/og";

export { alt, contentType, size };

export default function Image() {
  return renderOgImage();
}

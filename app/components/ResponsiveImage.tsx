import Image, { type ImageProps } from "next/image";
import phoneImages from "../lib/phone-images.json";

// Phones match the site's mobile layout (Tailwind's md breakpoint is 768px)
const PHONE_QUERY = "(max-width: 767px)";

// next/image, plus a smaller copy for phones when one exists (see
// scripts/generate-phone-images.mjs). Wider screens get the original file.
export default function ResponsiveImage({ priority, loading, alt, ...props }: ImageProps) {
  const src = typeof props.src === "string" ? decodeURI(props.src) : undefined;
  const phoneSrc = src ? (phoneImages as Record<string, string>)[src] : undefined;

  if (!phoneSrc) return <Image priority={priority} loading={loading} alt={alt} {...props} />;

  // `priority` would preload the full-size file on phones too, so instead load
  // eagerly at high priority: the <picture> is in the initial HTML, so the
  // browser still finds it early and fetches the right size for the screen.
  return (
    <picture style={{ display: "contents" }}>
      <source media={PHONE_QUERY} srcSet={encodeURI(phoneSrc)} />
      <Image
        loading={priority ? "eager" : loading}
        fetchPriority={priority ? "high" : props.fetchPriority}
        alt={alt}
        {...props}
      />
    </picture>
  );
}

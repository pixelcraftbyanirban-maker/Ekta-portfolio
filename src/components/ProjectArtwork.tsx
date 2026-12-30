import Image from "next/image";

interface ProjectArtworkProps {
  coverImage: string;
  coverAlt: string;
  priority?: boolean;
}

/**
 * Renders the studio mockup cover photography inside a warm neutral exhibition frame.
 */
export function ProjectArtwork({
  coverImage,
  coverAlt,
  priority = false,
}: ProjectArtworkProps) {
  return (
    <div className="relative w-full h-full bg-[var(--color-surface-card)] overflow-hidden">
      <Image
        src={coverImage}
        alt={coverAlt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 48vw, 95vw"
        className="object-cover object-center select-none"
      />
    </div>
  );
}

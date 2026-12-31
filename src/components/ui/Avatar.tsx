import Image from "next/image";
import { cn, initials } from "@/lib/utils";

type AvatarProps = {
  name: string;
  src?: string;
  size?: number;
  className?: string;
};

/** Author avatar: photo when available, otherwise a monogram disc. */
export default function Avatar({ name, src, size = 40, className }: AvatarProps) {
  const style = { width: size, height: size, fontSize: Math.round(size * 0.32) };

  if (src) {
    return (
      <Image
        src={src}
        alt={`Portrait of ${name}`}
        width={size}
        height={size}
        className={cn("rounded-full object-cover", className)}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      style={style}
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-linear-to-br from-char-2 to-line font-bold text-cream ring-1 ring-line",
        className
      )}
    >
      {initials(name)}
    </span>
  );
}

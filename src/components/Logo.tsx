import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  markClassName?: string;
  inverted?: boolean;
};

export default function Logo({ className, markClassName, inverted = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Ember digital marketing agency, home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid h-7 w-7 place-items-center transition-transform duration-500 group-hover:rotate-90",
          inverted ? "bg-ink" : "bg-ember",
          markClassName
        )}
      >
        <span className={cn("h-2.5 w-2.5 rotate-45", inverted ? "bg-ember" : "bg-ink")} />
      </span>
      <span className="font-display text-[1.65rem] uppercase leading-none tracking-[0.04em]">
        Ember
        <span className="ml-0.5 align-super text-[0.55rem] text-ember">®</span>
      </span>
    </Link>
  );
}

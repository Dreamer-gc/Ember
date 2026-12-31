import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Diagonal arrow that swaps out for a second copy on group hover. */
export default function ArrowIcon({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-block h-4 w-4 overflow-hidden", className)}
    >
      <ArrowUpRight
        strokeWidth={2.5}
        className="absolute inset-0 h-full w-full transition-transform duration-300 ease-out group-hover:translate-x-5 group-hover:-translate-y-5"
      />
      <ArrowUpRight
        strokeWidth={2.5}
        className="absolute inset-0 h-full w-full -translate-x-5 translate-y-5 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0"
      />
    </span>
  );
}

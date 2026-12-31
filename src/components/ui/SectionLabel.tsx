import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "ember" | "cream";
};

export default function SectionLabel({ children, className, tone = "ember" }: SectionLabelProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em]",
        tone === "ember" ? "text-ember" : "text-cream",
        className
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

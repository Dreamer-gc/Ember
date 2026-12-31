import { tickerItems } from "@/lib/data";
import { cn } from "@/lib/utils";

type StripProps = {
  className?: string;
  textClassName?: string;
  separatorClassName?: string;
  reverse?: boolean;
};

function Strip({ className, textClassName, separatorClassName, reverse = false }: StripProps) {
  return (
    <div
      className={cn(
        "flex overflow-hidden whitespace-nowrap py-4 md:py-5",
        className,
        reverse ? "animate-ticker-reverse" : "animate-ticker",
        "hover:[animation-play-state:paused]"
      )}
    >
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0 items-center">
          {tickerItems.map((item) => (
            <li
              key={item}
              className={cn(
                "flex items-center font-display text-[2.5rem] uppercase leading-none tracking-tight md:text-6xl",
                textClassName
              )}
            >
              <span className="px-5 md:px-8">{item}</span>
              <span aria-hidden="true" className={cn("text-2xl md:text-3xl", separatorClassName)}>
                ✦
              </span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Two-tone infinite marquee, tilted for an editorial break between sections. */
export default function Ticker() {
  return (
    <div aria-hidden="true" className="relative z-10 -my-6 overflow-hidden py-12 lg:-my-10">
      <div className="-ml-[5vw] w-[110vw] -rotate-2">
        <Strip className="border-y border-line bg-ink" textClassName="text-outline" separatorClassName="text-ember" />
        <Strip className="bg-ember" textClassName="text-ink" separatorClassName="text-ink" reverse />
      </div>
    </div>
  );
}

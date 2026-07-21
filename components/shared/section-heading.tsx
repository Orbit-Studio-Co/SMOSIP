import { cn } from "@/lib/utils";
import { AnimatedInView } from "./animated-in-view";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  className?: string;
}) {
  return (
    <AnimatedInView
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className,
      )}
    >
      {eyebrow && (
        <span className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-xl text-balance text-muted-foreground">{subtitle}</p>
      )}
    </AnimatedInView>
  );
}

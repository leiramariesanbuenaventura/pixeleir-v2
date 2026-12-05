import { ArrowUpIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ButtonProps = {
  label: string;
  href: string;
  onClick?: () => void;
  variant?: "default" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
};

export function ButtonRounded({
  label,
  href,
  onClick,
  variant,
  size,
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center gap-2 rounded-full transition hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0040CC]",
        className,
      )}
    >
      <span
        className={cn(
          buttonVariants({ variant, size }),
          "h-auto min-h-8 min-w-6 whitespace-nowrap rounded-full bg-[#FFC300] px-4 py-4 text-xs font-bold text-[#0040CC] hover:bg-[#FFC300] md:text-sm lg:text-base",
        )}
      >
        {label}
      </span>

      <span
        aria-hidden="true"
        className={cn(
          buttonVariants({ variant: "outline", size: "icon" }),
          "size-12 rounded-full border-[#FFC300] bg-[#FFC300] text-[#0040CC] hover:bg-[#FFC300] hover:text-[#0040CC] lg:size-14",
        )}
      >
        <ArrowUpIcon className="transition-transform group-hover:rotate-45" />
      </span>
    </a>
  );
}

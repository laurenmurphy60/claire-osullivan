import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowIcon } from "./icons";

type Size = "md" | "lg";

// Every call to action is a quiet text link: uppercase label in the
// section's text colour, with an underline that draws in on hover.
const base =
  "group/btn inline-flex items-center justify-start gap-3 font-body font-medium uppercase tracking-[var(--tracking-button)] text-strong transition-colors duration-base ease-out";

const sizes: Record<Size, string> = {
  md: "text-xs",
  lg: "text-sm",
};

type ButtonProps = {
  href: string;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">;

export function Button({ href, size = "md", arrow = false, children, className = "", ...rest }: ButtonProps) {
  const external = /^https?:\/\//.test(href);
  const classes = `${base} ${sizes[size]} ${className}`;
  const content = (
    <>
      <span className="link-draw pb-1">{children}</span>
      {arrow && (
        <ArrowIcon className="h-4 w-4 transition-transform duration-base ease-out group-hover/btn:translate-x-1" />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}

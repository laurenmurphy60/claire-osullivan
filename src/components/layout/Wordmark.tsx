import Link from "next/link";

export type Brand = { name: string; firstName: string; lastName: string };

/** Typographic apostrophes for display names. */
const curly = (text: string) => text.replace(/'/g, "\u2019");

export function Wordmark({ brand, className = "" }: { brand: Brand; className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${brand.name}, home`}
      className={`type-display group flex items-baseline gap-2 text-[1.75rem] leading-none text-white ${className}`}
    >
      <span>{curly(brand.firstName)}</span>
      <span className="text-white/55 transition-colors duration-base group-hover:text-white">{curly(brand.lastName)}</span>
      <span aria-hidden="true" className="h-1.5 w-1.5 self-center rounded-full bg-blue-500" />
    </Link>
  );
}

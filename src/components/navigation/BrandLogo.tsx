import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/navigation";

/**
 * Official bilingual House of Nooranaa logo (transparent PNG derivative of
 * the supplied artwork, trimmed + resized for the web — original preserved
 * in src/assets/logo). Never redrawn, recoloured or stretched.
 */
interface BrandLogoProps {
  /** Width classes controlling the rendered size per breakpoint. */
  className?: string;
}

export function BrandLogo({
  className = "w-[116px] sm:w-[128px] md:w-[150px] lg:w-[172px]",
}: BrandLogoProps) {
  return (
    <Link
      href={ROUTES.home}
      aria-label="House of Nooranaa — home"
      className="inline-flex shrink-0 items-center justify-center"
    >
      <Image
        src="/images/brand/logo.png"
        alt="House of Nooranaa"
        width={2472}
        height={1299}
        quality={90}
        priority
        sizes="(max-width: 639px) 116px, (max-width: 767px) 128px, (max-width: 1023px) 150px, 172px"
        className={cn(
          "h-auto transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          className,
        )}
      />
    </Link>
  );
}

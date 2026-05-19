import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function Logo({ className = "h-12 w-auto", priority = false }: LogoProps) {
  return (
    <Link href="/#accueil" aria-label="DA VINCI WATCHES - PARIS" className="inline-flex items-center">
      <Image
        src="/images/logo.png"
        alt="DA VINCI WATCHES - PARIS"
        width={400}
        height={136}
        priority={priority}
        className={className}
      />
    </Link>
  );
}

import Image from "next/image";

/**
 * Brand background section. Renders the portrait artwork on mobile and the
 * landscape artwork from sm: up. It's a self-contained block sized by
 * `className` (height/min-height), so it never bleeds into the header above
 * or the footer below — those are separate siblings in the page layout.
 */
export default function BrandHero({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative isolate flex items-center justify-center overflow-hidden bg-black ${className}`}>
      <Image src="/portrait.jpg" alt="" fill priority className="object-cover sm:hidden" />
      <Image src="/lamd.jpg" alt="" fill priority className="hidden object-cover sm:block" />
      <div className="absolute inset-0 bg-black/45" />
      {children && <div className="relative z-10 w-full px-4">{children}</div>}
    </div>
  );
}

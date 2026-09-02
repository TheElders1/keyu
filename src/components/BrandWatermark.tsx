import Image from "next/image";

/**
 * A faint, full-page brand backdrop — like a watermark on a flyer, not a
 * hero. Fixed behind the content (z-index below everything, no pointer
 * events), so pages can drop it in without changing their layout.
 */
export default function BrandWatermark() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white" aria-hidden>
      <Image src="/portrait.jpg" alt="" fill className="object-cover opacity-[0.08] sm:hidden" />
      <Image src="/lamd.jpg" alt="" fill className="hidden object-cover opacity-[0.08] sm:block" />
    </div>
  );
}

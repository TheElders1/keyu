export default function PromoBanner() {
  return (
    <div className="bg-brand text-white">
      <div className="container-page flex flex-wrap items-center justify-center gap-2 py-2.5 text-center text-xs font-medium sm:text-sm">
        <span>🎉 FIRST ORDER? GET FREE SHIPPING</span>
        <span className="hidden sm:inline text-neutral-300">
          — create an account and it&apos;s applied automatically at checkout.
        </span>
      </div>
    </div>
  );
}

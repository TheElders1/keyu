interface Testimonial {
  id: string;
  customerName: string;
  message: string;
  rating: number;
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="container-page py-14">
      <h2 className="mb-8 text-center text-2xl font-bold">What our customers say</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.id} className="card p-6">
            <div className="mb-2 text-accent" aria-hidden>
              {"★".repeat(t.rating)}{"☆".repeat(5 - t.rating)}
            </div>
            <p className="text-sm text-neutral-700">&ldquo;{t.message}&rdquo;</p>
            <p className="mt-3 text-sm font-semibold">{t.customerName}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

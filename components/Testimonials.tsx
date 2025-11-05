const testimonials = [
  {
    name: "Maria Lopez",
    role: "Lifestyle Creator • 120k on IG",
    quote:
      "I batch 5 reels in 45 minutes now. AI Studio gave me hooks that actually match my brand energy. Closed $11k in affiliate commissions in 21 days.",
    avatar: "ML"
  },
  {
    name: "Darius Franklin",
    role: "YouTube Educator • 85k subs",
    quote:
      "The posting cadence + DM scripts have my Shorts pulling 38% opt-in rates. It's the first tool that links content directly to cashflow.",
    avatar: "DF"
  },
  {
    name: "Sasha Kim",
    role: "Wellness Coach • 62k community",
    quote:
      "I finally feel confident promoting offers. Every script sounds like me, and the funnel steps keep my list growing steady.",
    avatar: "SK"
  }
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-slate-200 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-12 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 right-6 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Trusted by creators who scale with affiliate offers
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-3xl border border-white/10 bg-[#0c0c22] p-6 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/30 text-sm font-semibold text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-brand-200">{testimonial.role}</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-300">{testimonial.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

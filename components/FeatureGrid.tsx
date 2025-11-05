const features: Array<{
  title: string;
  description: string;
  highlight: string;
}> = [
  {
    title: "AI Script Sprints",
    description:
      "Craft 45-second video scripts mapped to the exact affiliate offer and buyer journey that matches your niche.",
    highlight: "Auto-builds hook, story beats, CTA, B-roll overlays.",
  },
  {
    title: "Campaign Control Room",
    description:
      "Plan your week across Instagram & YouTube with done-for-you posting cadence, captions, and retarget plays.",
    highlight: "Stop guessing. Publish pre-vetted angles that convert.",
  },
  {
    title: "Affiliate Offer Sync",
    description:
      "Drop any product or lead magnet and our AI repositions it with urgency, scarcity, and proof aligned to your avatar.",
    highlight: "Instagrams Reels + YouTube Shorts + Lead Funnel = 🔥",
  }
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 lg:px-8" id="features">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="lg:w-1/2">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-200">
            Growth Engine
          </span>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Every tool you need to turn attention into affiliate revenue.
          </h2>
          <p className="mt-6 text-base text-slate-300">
            Whether you&apos;re promoting digital courses, SaaS products, or
            Amazon finds, Affiliate AI Studio builds the story, visuals, and
            monetization ladder so you can stay consistent and profitable.
          </p>
          <ul className="mt-8 space-y-4 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-400" />
              <span>Auto-generate talking points tied to revenue outcomes.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-400" />
              <span>Plug & play captions engineered for saves and comments.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-400" />
              <span>Layer email + DM follow-up to close more affiliate sales.</span>
            </li>
          </ul>
        </div>
        <div className="grid gap-6 lg:w-1/2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="gradient-border relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.04] p-8 shadow-xl backdrop-blur"
            >
              <div className="text-sm uppercase tracking-wider text-brand-200">
                {feature.title}
              </div>
              <p className="mt-4 text-base text-slate-200">
                {feature.description}
              </p>
              <p className="mt-6 text-sm font-semibold text-slate-100">
                {feature.highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

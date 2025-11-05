const steps = [
  {
    title: "Lock in your irresistible hook",
    description:
      "AI re-writes your offer stack for attention platforms, gives you scroll-stopping intros and pattern interrupts."
  },
  {
    title: "Batch your high-converting scripts",
    description:
      "Generate full 45-second short-form scripts with on-screen prompts, b-roll directions, and CTA overlays."
  },
  {
    title: "Launch the monetization funnel",
    description:
      "Connect your freebie or low-ticket lead magnet, pair the captions + DM workflows, and capture monetizable leads."
  },
  {
    title: "Amplify with retargeting",
    description:
      "Deploy retarget reels & shorts, remix the hook, turn comments into FAQs, and scale with micro-influencer collabs."
  }
];

const resources = [
  {
    title: "60 Viral Hooks for Creators",
    link: "https://affiliateaistudio.com/resources/viral-hooks"
  },
  {
    title: "Affiliate Offer Scorecard",
    link: "https://affiliateaistudio.com/resources/offer-scorecard"
  },
  {
    title: "Camera Confidence Warmups",
    link: "https://affiliateaistudio.com/resources/confidence"
  }
];

export function PlaybookSection() {
  return (
    <section
      id="playbook"
      className="mx-auto max-w-6xl px-6 py-24 text-slate-200 lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            The Short-Form Affiliate Playbook
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Swipe the exact workflow top creators use to close affiliate sales
            with every piece of content. Make it binge-worthy, shareable, and
            revenue focused.
          </p>
          <ol className="mt-8 space-y-6">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <span className="text-sm font-semibold text-brand-200">
                  Step {index + 1}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-tl from-[#10102a] via-[#0d0d26] to-[#08081a] p-6">
            <h3 className="text-xl font-semibold text-white">
              Launch Checklist
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>🎯 Pick a single transformation and quantify it.</li>
              <li>🎤 Shoot 3 variations of the hook with different energy.</li>
              <li>🎬 Add B-roll overlays pacing every 0.7 seconds.</li>
              <li>💬 Pin a CTA comment & reply with your opt-in link.</li>
              <li>🧠 Recycle best-performing hook into 5 more angles.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold text-white">
              Free Creator Resources
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Fuel your next content sprint with swipe files engineered for
              conversions.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-brand-200">
              {resources.map((resource) => (
                <li key={resource.title}>
                  <a
                    href={resource.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-white"
                  >
                    {resource.title} →
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold text-white">
              Ready-to-post camera prompts
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Read these right before you hit record to keep your delivery on
              point:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li>“If my audience ignores this, what will it cost them?”</li>
              <li>“How can I reveal the solution visually in 3 seconds?”</li>
              <li>“What proof clip can I drop at the 20-second mark?”</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

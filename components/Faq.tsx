const faqs = [
  {
    question: "Do I need to be on camera for these campaigns?",
    answer:
      "Camera-forward content is powerful, but we also provide alternative B-roll prompts, screen recordings, and text-based templates if you want to stay voice-over only."
  },
  {
    question: "Will this work if I'm just starting with affiliate marketing?",
    answer:
      "Absolutely. The generator helps you define your audience, craft a clear value ladder, and gives you daily content angles so you can build traction quickly."
  },
  {
    question: "Can I promote multiple offers at once?",
    answer:
      "Yes. Create separate campaign blueprints for each offer and stack them in the weekly content planner. Each blueprint adapts to that offer’s benefits and angle."
  },
  {
    question: "How do I track results from my reels and shorts?",
    answer:
      "We include a Notion dashboard template and tracking spreadsheet so you can monitor views, saves, click-through rates, and affiliate payouts in one place."
  }
];

export function Faq() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-slate-200 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 shadow-lg">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          FAQs: Building your affiliate engine
        </h2>
        <dl className="mt-8 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-white/10 bg-[#0c0c22] p-6"
            >
              <dt className="text-lg font-semibold text-white">
                {faq.question}
              </dt>
              <dd className="mt-2 text-sm text-slate-300">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

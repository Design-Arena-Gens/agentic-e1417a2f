import Link from "next/link";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-500/30 via-transparent to-brand-500/30 blur-3xl" />
      <div className="relative mx-auto max-w-5xl rounded-[46px] border border-white/10 bg-[#0a0a22] px-8 py-16 text-center shadow-2xl">
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Ready to turn attention into affiliate revenue?
        </h2>
        <p className="mt-4 text-base text-slate-300">
          Launch with the playbooks, scripts, and funnels that pull conversions
          from every reel, short, and community touchpoint. Your next campaign
          can be live in the next 9 minutes.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#generator"
            className="rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-brand-400"
          >
            Start Generating Now
          </Link>
          <a
            href="https://affiliateaistudio.com/playbooks"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 px-6 py-3 text-base font-semibold text-white transition hover:border-white/40"
          >
            Download Sample Campaign
          </a>
        </div>
      </div>
    </section>
  );
}

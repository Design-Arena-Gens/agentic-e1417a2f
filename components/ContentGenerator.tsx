/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useTransition } from "react";

type Platform = "instagram" | "youtube";
type Tone = "hype" | "educational" | "story" | "authority";
type Goal = "traffic" | "opt-ins" | "sales";

interface GenerationPayload {
  niche: string;
  offerName: string;
  platform: Platform;
  tone: Tone;
  audience: string;
  goal: Goal;
}

interface CampaignPlan {
  hook: string;
  shortScript: string;
  captions: string[];
  hashtags: string[];
  callToAction: string;
  thumbnailIdeas: string[];
  postingSchedule: string[];
  collaborationIdeas: string[];
  funnelSteps: string[];
  retargetingAngles: string[];
  monetizationTips: string[];
  captionStructure: string;
}

const tones: Array<{ label: string; value: Tone; blurb: string }> = [
  {
    label: "Hype Builder",
    value: "hype",
    blurb: "Perfect for launches & viral countdowns."
  },
  {
    label: "Educational",
    value: "educational",
    blurb: "Teach specific frameworks with authority."
  },
  {
    label: "Story Mode",
    value: "story",
    blurb: "Connect emotionally and sell through narrative."
  },
  {
    label: "Authority Mode",
    value: "authority",
    blurb: "Position yourself as the go-to strategist."
  }
];

const goals: Array<{ label: string; value: Goal }> = [
  { label: "Drive Traffic", value: "traffic" },
  { label: "Collect Opt-ins", value: "opt-ins" },
  { label: "Close Sales", value: "sales" }
];

const platforms: Array<{ label: string; value: Platform }> = [
  { label: "Instagram Reels", value: "instagram" },
  { label: "YouTube Shorts", value: "youtube" }
];

export function ContentGenerator() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<CampaignPlan | null>(null);
  const [payload, setPayload] = useState<GenerationPayload>({
    niche: "Fitness coaching for busy professionals",
    offerName: "HIIT Home Accelerator",
    platform: "instagram",
    tone: "hype",
    audience: "Young professionals who want fast workouts at home",
    goal: "opt-ins"
  });

  const handleChange = <K extends keyof GenerationPayload>(
    key: K,
    value: GenerationPayload[K]
  ) => {
    setPayload((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = () => {
    setError(null);
    startTransition(async () => {
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) {
          const body = await response.json();
          throw new Error(body.error ?? "Failed to generate plan.");
        }

        const body = (await response.json()) as { plan: CampaignPlan };
        setPlan(body.plan);
      } catch (err) {
        setPlan(null);
        setError(err instanceof Error ? err.message : "Unexpected error.");
      }
    });
  };

  return (
    <section
      id="generator"
      className="relative overflow-hidden bg-[#08081a] py-24"
    >
      <div className="pointer-events-none absolute inset-x-6 top-10 h-48 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[360px,1fr] lg:px-8">
        <aside className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <h3 className="text-lg font-semibold text-white">
            Campaign Blueprint
          </h3>
          <p className="mt-4 text-sm text-slate-300">
            Enter the offer you want to promote, adjust the tone, and pick the
            platform you want to dominate. We&apos;ll map the full script,
            captions, and funnel steps for you.
          </p>
          <div className="mt-6 grid gap-4">
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-wide text-slate-400">
                Niche / positioning
              </span>
              <textarea
                value={payload.niche}
                onChange={(event) => handleChange("niche", event.target.value)}
                rows={2}
                className="rounded-xl border border-white/10 bg-[#0c0c22] px-3 py-2 text-sm text-white outline-none transition focus:border-brand-400"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-wide text-slate-400">
                Offer / product
              </span>
              <input
                value={payload.offerName}
                onChange={(event) =>
                  handleChange("offerName", event.target.value)
                }
                className="rounded-xl border border-white/10 bg-[#0c0c22] px-3 py-2 text-sm text-white outline-none transition focus:border-brand-400"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-xs uppercase tracking-wide text-slate-400">
                Target audience
              </span>
              <textarea
                value={payload.audience}
                onChange={(event) =>
                  handleChange("audience", event.target.value)
                }
                rows={2}
                className="rounded-xl border border-white/10 bg-[#0c0c22] px-3 py-2 text-sm text-white outline-none transition focus:border-brand-400"
              />
            </label>
            <div className="grid gap-3">
              <span className="text-xs uppercase tracking-wide text-slate-400">
                Priority goal
              </span>
              <div className="grid grid-cols-3 gap-2">
                {goals.map((goal) => (
                  <button
                    key={goal.value}
                    type="button"
                    onClick={() => handleChange("goal", goal.value)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      payload.goal === goal.value
                        ? "border-brand-400 bg-brand-500/20 text-white"
                        : "border-white/10 bg-[#0c0c22] text-slate-300 hover:border-brand-300/40"
                    }`}
                  >
                    {goal.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-3">
              <span className="text-xs uppercase tracking-wide text-slate-400">
                Platform focus
              </span>
              <div className="grid grid-cols-2 gap-2">
                {platforms.map((platform) => (
                  <button
                    key={platform.value}
                    type="button"
                    onClick={() => handleChange("platform", platform.value)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      payload.platform === platform.value
                        ? "border-brand-400 bg-brand-500/20 text-white"
                        : "border-white/10 bg-[#0c0c22] text-slate-300 hover:border-brand-300/40"
                    }`}
                  >
                    {platform.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>
        <div className="grid gap-8">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#10102a] via-[#0d0d26] to-[#08081a] p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Tone & Energy
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Choose how you want your video and captions to feel.
                </p>
              </div>
              <button
                type="button"
                onClick={handleGenerate}
                className="rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isPending}
              >
                {isPending ? "Generating…" : "Generate Campaign"}
              </button>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {tones.map((tone) => (
                <button
                  key={tone.value}
                  type="button"
                  onClick={() => handleChange("tone", tone.value)}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    payload.tone === tone.value
                      ? "border-brand-300 bg-brand-500/10 text-white"
                      : "border-white/10 bg-[#0c0c22] text-slate-300 hover:border-brand-300/40"
                  }`}
                >
                  <div className="text-sm font-semibold">{tone.label}</div>
                  <div className="mt-1 text-xs text-slate-400">{tone.blurb}</div>
                </button>
              ))}
            </div>
            {error ? (
              <p className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                {error}
              </p>
            ) : null}
          </div>
          <div className="grid gap-6">
            {plan ? (
              <>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-white">
                    Viral Hook & Script
                  </h4>
                  <div className="mt-3 text-sm text-brand-200">{plan.hook}</div>
                  <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-black/30 p-4 text-sm text-slate-200">
                    {plan.shortScript}
                  </pre>
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h4 className="text-lg font-semibold text-white">
                      Caption Blueprint
                    </h4>
                    <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">
                      Primary caption
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap text-sm text-slate-200">
                      {plan.captions[0]}
                    </pre>
                    <div className="mt-4 text-xs text-slate-400">
                      {plan.captionStructure}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {plan.hashtags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-[#0f0f29] px-3 py-1 text-xs text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h4 className="text-lg font-semibold text-white">
                      Funnel & Monetization
                    </h4>
                    <div className="mt-3 space-y-3 text-sm text-slate-200">
                      <div>
                        <div className="text-xs uppercase tracking-wide text-slate-400">
                          Funnel flow
                        </div>
                        <ul className="mt-2 space-y-1">
                          {plan.funnelSteps.map((step) => (
                            <li key={step} className="flex gap-2 text-xs">
                              <span className="mt-1 h-2 w-2 rounded-full bg-brand-400" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-xs uppercase tracking-wide text-slate-400">
                          Monetization moves
                        </div>
                        <ul className="mt-2 space-y-1">
                          {plan.monetizationTips.map((tip) => (
                            <li key={tip} className="flex gap-2 text-xs">
                              <span className="mt-1 h-2 w-2 rounded-full bg-brand-400" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h4 className="text-lg font-semibold text-white">
                      Posting Schedule
                    </h4>
                    <ul className="mt-3 space-y-3 text-sm text-slate-200">
                      {plan.postingSchedule.map((slot) => (
                        <li key={slot}>{slot}</li>
                      ))}
                    </ul>
                    <h4 className="mt-6 text-lg font-semibold text-white">
                      Retargeting Angles
                    </h4>
                    <ul className="mt-3 space-y-3 text-sm text-slate-200">
                      {plan.retargetingAngles.map((angle) => (
                        <li key={angle}>{angle}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                    <h4 className="text-lg font-semibold text-white">
                      Thumbnail & Collaboration
                    </h4>
                    <ul className="mt-3 space-y-3 text-sm text-slate-200">
                      {plan.thumbnailIdeas.map((idea) => (
                        <li key={idea}>{idea}</li>
                      ))}
                    </ul>
                    <h4 className="mt-6 text-lg font-semibold text-white">
                      Collab & Growth
                    </h4>
                    <ul className="mt-3 space-y-3 text-sm text-slate-200">
                      {plan.collaborationIdeas.map((idea) => (
                        <li key={idea}>{idea}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-3xl border border-dashed border-white/10 bg-transparent p-12 text-center text-sm text-slate-400">
                Populate your niche, offer, tone, and platform, then hit
                &ldquo;Generate Campaign&rdquo; to get your full AI-powered
                content playbook.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

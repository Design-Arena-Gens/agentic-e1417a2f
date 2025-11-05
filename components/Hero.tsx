"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-radial-glow blur-3xl" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center md:py-32 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 backdrop-blur"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          AI Affiliate Launchpad for Creators
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          Turn your reels & shorts into{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-200 via-white to-brand-400">
            high-converting affiliate funnels
          </span>
          .
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-8 max-w-2xl text-lg text-slate-300"
        >
          Affiliate AI Studio builds viral hooks, scripts, and captions for your
          Instagram Reels and YouTube Shorts. Launch complete campaigns in
          minutes, package your offers, and scale affiliate revenue without an
          agency retainer.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="#generator"
            className="rounded-full bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand-500/40 transition hover:bg-brand-400"
          >
            Generate My Campaign
          </Link>
          <Link
            href="#playbook"
            className="rounded-full border border-white/10 px-6 py-3 text-base font-semibold text-white transition hover:border-white/30 hover:text-brand-200"
          >
            See the Playbook
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-16 w-full max-w-4xl rounded-3xl border border-white/10 bg-white/5 px-6 py-8 text-left shadow-2xl backdrop-blur"
        >
          <div className="text-sm uppercase tracking-wide text-brand-200">
            The Affiliate Pulse Report
          </div>
          <div className="mt-3 grid gap-6 text-sm text-slate-200 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm text-slate-400">Average ROI</div>
              <div className="mt-2 text-2xl font-semibold text-white">228%</div>
              <p className="mt-1 text-xs text-slate-400">
                From creators implementing the 3-step short-form funnel.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm text-slate-400">Campaigns Launched</div>
              <div className="mt-2 text-2xl font-semibold text-white">
                14,600+
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Scripts & hooks generated in the last 30 days.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm text-slate-400">Creator Niche Fit</div>
              <div className="mt-2 text-2xl font-semibold text-white">97%</div>
              <p className="mt-1 text-xs text-slate-400">
                Satisfaction score from launching with AI playbooks.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

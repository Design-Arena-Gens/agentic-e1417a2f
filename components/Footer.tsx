import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040410]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div className="text-base font-semibold text-white">
            Affiliate AI Studio
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Engineered for creators who monetize fast with short-form content.
          </p>
        </div>
        <nav className="flex flex-wrap gap-6 text-xs uppercase tracking-wide text-slate-400">
          <Link href="#features" className="transition hover:text-white">
            Features
          </Link>
          <Link href="#generator" className="transition hover:text-white">
            Generator
          </Link>
          <Link href="#playbook" className="transition hover:text-white">
            Playbook
          </Link>
          <a
            href="https://affiliateaistudio.com/resources"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            Resources
          </a>
        </nav>
        <div className="text-xs text-slate-500">
          © {new Date().getFullYear()} Affiliate AI Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

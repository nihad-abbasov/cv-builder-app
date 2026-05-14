import Link from "next/link";
import { FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/70 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-2 text-zinc-900">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white">
              <FileText className="h-4 w-4" />
            </span>
            <span className="text-base font-semibold">CV Builder</span>
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600">
            <Link href="/" className="hover:text-zinc-900">
              Home
            </Link>
            <Link href="/builder" className="hover:text-zinc-900">
              Builder
            </Link>
            <Link href="#features" className="hover:text-zinc-900">
              Features
            </Link>
            <Link href="#templates" className="hover:text-zinc-900">
              Templates
            </Link>
          </nav>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-500 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} CV Builder. All data is stored locally
            in your browser.
          </p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}

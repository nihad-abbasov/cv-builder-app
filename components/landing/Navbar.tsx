import Link from "next/link";
import { FileText } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 text-zinc-900">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
            <FileText className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold">CV Builder</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-zinc-600 md:flex">
          <Link href="#features" className="hover:text-zinc-900">
            Features
          </Link>
          <Link href="#templates" className="hover:text-zinc-900">
            Templates
          </Link>
          <Link href="#how-it-works" className="hover:text-zinc-900">
            How it works
          </Link>
        </nav>
        <Link
          href="/builder"
          className="inline-flex h-9 items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Build CV
        </Link>
      </div>
    </header>
  );
}

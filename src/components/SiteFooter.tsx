import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          <span className="text-sm font-semibold">Watch Player</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-black/50 dark:text-white/50">
          <Link href="/privacy" className="transition-colors hover:text-black dark:hover:text-white">
            Privacy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-black dark:hover:text-white">
            Terms
          </Link>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/10 dark:border-white/15">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-10 text-sm text-black/65 dark:text-white/65 sm:flex-row sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} Watch Player</div>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-black dark:hover:text-white">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-black dark:hover:text-white">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

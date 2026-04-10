import Link from "next/link";
import { releases } from "@/lib/releases";

export default function ReleasesPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Releases</h1>
      <p className="mt-2 max-w-2xl text-base text-black/70 dark:text-white/70">
        What’s new in Watch Player.
      </p>

      <div className="mt-10 grid gap-6">
        {releases.map((r) => (
          <article
            key={r.version}
            className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/15 dark:bg-black"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="text-lg font-semibold">Version {r.version}</h2>
              <div className="text-sm text-black/60 dark:text-white/60">{r.date}</div>
            </div>

            <ul className="mt-4 grid gap-2 text-sm text-black/70 dark:text-white/70">
              {r.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-black/35 dark:bg-white/35" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              {r.downloadUrl ? (
                <Link
                  href="/download"
                  className="text-sm font-medium text-black/80 underline underline-offset-4 hover:text-black dark:text-white/80 dark:hover:text-white"
                >
                  Download this release
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

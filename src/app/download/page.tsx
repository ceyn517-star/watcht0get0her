"use client";

import { useEffect, useState } from "react";

type MetadataResponse =
  | {
      ok: true;
      primaryFile: null | {
        name: string;
        size: number;
        sizeHuman: string;
        downloadPath: string;
      };
      fileCount: number;
    }
  | { ok: false; message: string; status?: number };

export default function DownloadPage() {
  const [meta, setMeta] = useState<MetadataResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch("/api/download-metadata", { cache: "no-store" });
        const json = (await res.json()) as MetadataResponse;
        if (!cancelled) setMeta(json);
      } catch {
        if (!cancelled)
          setMeta({ ok: false, message: "Unable to load download metadata." });
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      {/* Hero Download Section */}
      <section className="hero-gradient relative overflow-hidden rounded-3xl p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-400/20 blur-3xl animate-pulse-glow"
        />

        <div className="relative text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-medium text-accent">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Safe & Free Download
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Download <span className="gradient-text">Watch Player</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-black/60 dark:text-white/60">
            Get the latest Windows installer. Share a room, talk over voice, and stay in sync.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <a
              className="glow-button inline-flex h-14 items-center justify-center rounded-2xl bg-accent px-8 text-sm font-semibold text-white transition-all"
              href={meta?.ok && meta.primaryFile ? meta.primaryFile.downloadPath : "#"}
              aria-disabled={!(meta?.ok && meta.primaryFile)}
            >
              <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download for Windows
            </a>
            <div className="text-sm text-black/50 dark:text-white/50">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Loading file info…
                </span>
              ) : meta?.ok ? (
                meta.primaryFile ? (
                  <span>
                    {meta.primaryFile.name}
                    {meta.primaryFile.sizeHuman ? ` • ${meta.primaryFile.sizeHuman}` : ""}
                  </span>
                ) : (
                  "File info unavailable."
                )
              ) : (
                meta?.message ?? "File info unavailable."
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="glass-card rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-accent">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="mt-4 text-sm font-semibold">Synchronized playback</div>
          <div className="mt-2 text-sm text-black/60 dark:text-white/60">
            Play, pause, and seek together.
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-accent">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <div className="mt-4 text-sm font-semibold">Voice chat</div>
          <div className="mt-2 text-sm text-black/60 dark:text-white/60">
            Talk in real-time while watching.
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-accent">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div className="mt-4 text-sm font-semibold">Private rooms</div>
          <div className="mt-2 text-sm text-black/60 dark:text-white/60">
            Invite friends with a room code.
          </div>
        </div>
      </section>

      {/* Visual Section */}
      <section className="mt-12 flex flex-col items-center gap-8 sm:flex-row">
        <div className="flex-1">
          <img
            src="/images/undraw-video-streaming.svg"
            alt="Video streaming with synchronized playback"
            className="h-auto w-full max-w-md rounded-2xl"
            width={400}
            height={300}
          />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-xl font-bold">Ready to watch together?</h3>
          <p className="mt-3 text-sm text-black/60 dark:text-white/60 leading-relaxed">
            Download now and start your first watch party with friends. It's free and works on Windows.
          </p>
          <div className="mt-6">
            <a
              href={meta?.ok && meta.primaryFile ? meta.primaryFile.downloadPath : "#"}
              aria-disabled={!(meta?.ok && meta.primaryFile)}
              className="glow-button inline-flex h-12 items-center justify-center rounded-2xl bg-accent px-6 text-sm font-semibold text-white transition-all"
            >
              <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download for Windows
            </a>
          </div>
        </div>
      </section>

      <p className="mt-12 text-center text-xs text-black/40 dark:text-white/40">
        Having trouble? Try again, or contact support.
      </p>
    </main>
  );
}

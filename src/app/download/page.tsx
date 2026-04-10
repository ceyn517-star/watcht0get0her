"use client";

import { useEffect, useState } from "react";

const DOWNLOAD_URL = "https://gofile.io/d/Ettwkd";

type MetadataResponse =
  | {
      ok: true;
      primaryFile: null | { name: string; size: number; sizeHuman: string };
      fileCount: number;
      contentId: string;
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
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <section className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-10 shadow-sm dark:border-white/15 dark:bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-fuchsia-500/20 to-cyan-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-400/15 via-sky-400/15 to-violet-400/15 blur-3xl"
        />

        <div className="relative">
          <h1 className="text-3xl font-semibold tracking-tight">Download Watch Player</h1>
          <p className="mt-2 max-w-2xl text-base text-black/70 dark:text-white/70">
            Get the latest Windows installer. Share a room, talk over voice, and stay in sync.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
                href={DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer noopener"
              >
                Download for Windows
              </a>
              <div className="text-sm text-black/60 dark:text-white/60">
                {loading ? (
                  "Loading file info…"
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

            <div className="flex items-center gap-4 text-sm">
              <a
                href="/releases"
                className="text-black/70 underline underline-offset-4 hover:text-black dark:text-white/70 dark:hover:text-white"
              >
                Releases
              </a>
              <a
                href="/media"
                className="text-black/70 underline underline-offset-4 hover:text-black dark:text-white/70 dark:hover:text-white"
              >
                Screenshots
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-black/10 bg-white/70 p-6 backdrop-blur dark:border-white/15 dark:bg-black/40">
              <div className="text-sm font-semibold">Synchronized playback</div>
              <div className="mt-2 text-sm text-black/65 dark:text-white/65">
                Play, pause, and seek together.
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/70 p-6 backdrop-blur dark:border-white/15 dark:bg-black/40">
              <div className="text-sm font-semibold">Voice chat</div>
              <div className="mt-2 text-sm text-black/65 dark:text-white/65">
                Talk in real-time while watching.
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white/70 p-6 backdrop-blur dark:border-white/15 dark:bg-black/40">
              <div className="text-sm font-semibold">Private rooms</div>
              <div className="mt-2 text-sm text-black/65 dark:text-white/65">
                Invite friends with a room code.
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row">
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
              <h3 className="text-lg font-semibold">Ready to watch together?</h3>
              <p className="mt-2 text-sm text-black/70 dark:text-white/70">
                Download now and start your first watch party with friends. It's free and works on Windows.
              </p>
              <div className="mt-4">
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
                >
                  Download for Windows
                </a>
              </div>
            </div>
          </div>

          <p className="mt-10 text-xs text-black/55 dark:text-white/55">
            Having trouble? If the download page doesn't open, your network may block GoFile. Try again on a different
            network.
          </p>
        </div>
      </section>
    </main>
  );
}

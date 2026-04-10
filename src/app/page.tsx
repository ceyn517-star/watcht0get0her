export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6">
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden pb-20 pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-400/20 blur-3xl animate-pulse-glow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-10 h-80 w-80 rounded-full bg-gradient-to-tr from-emerald-400/10 via-sky-400/10 to-violet-400/10 blur-3xl"
        />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-medium text-accent">
              <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse-glow" />
              v1.0.0 — Now Available
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Watch{" "}
              <span className="gradient-text">Together.</span>
              <br />
              Talk Together.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-black/60 dark:text-white/60 leading-relaxed">
              Watch Player is a Windows app built for long-distance movie nights.
              Create a room, invite friends, stay perfectly in sync, and chat over voice.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                className="glow-button inline-flex h-14 items-center justify-center rounded-2xl bg-accent px-8 text-sm font-semibold text-white transition-all"
                href="/download"
              >
                <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download for Windows
              </a>
              <a
                className="inline-flex h-14 items-center justify-center rounded-2xl glass-card px-8 text-sm font-medium transition-all hover:bg-black/[.03] dark:hover:bg-white/[.06]"
                href="/faq"
              >
                Learn More
              </a>
            </div>
          </div>

          <div className="relative animate-float">
            <div className="glass-card rounded-3xl p-6 shadow-lg">
              <img
                src="/images/undraw-group-video.svg"
                alt="Friends watching video together remotely"
                className="w-full rounded-2xl"
                width={400}
                height={300}
              />
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="glass-card rounded-xl p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </span>
                    Synced Playback
                  </div>
                  <div className="mt-1.5 text-sm text-black/55 dark:text-white/55">
                    Everyone stays on the same moment.
                  </div>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    </span>
                    Voice Chat
                  </div>
                  <div className="mt-1.5 text-sm text-black/55 dark:text-white/55">
                    Talk naturally while watching.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">Everything you need for movie nights</h2>
          <p className="mt-3 text-black/55 dark:text-white/55">Simple, fast, and built for togetherness.</p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-card rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-accent">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="mt-4 text-sm font-semibold">Fast Setup</div>
            <div className="mt-2 text-sm text-black/60 dark:text-white/60 leading-relaxed">
              Download the installer, launch the app, and create a room in seconds.
            </div>
          </div>
          <div className="glass-card rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-accent">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="mt-4 text-sm font-semibold">Built for Movie Nights</div>
            <div className="mt-2 text-sm text-black/60 dark:text-white/60 leading-relaxed">
              Designed for long sessions with friends, far or near.
            </div>
          </div>
          <div className="glass-card rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-accent">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 01-5.368 0m5.368 0L12 14m-3.316 1.342L6 18m3.316-5.658L6 6m9 0l-3.316 5.658M15 6l3.316 5.658M15 6h3m-3.316 5.658L18 18m-3.316-5.658L12 14" />
              </svg>
            </div>
            <div className="mt-4 text-sm font-semibold">Simple Sharing</div>
            <div className="mt-2 text-sm text-black/60 dark:text-white/60 leading-relaxed">
              Send a room code and start watching together instantly.
            </div>
          </div>
          <div className="glass-card rounded-2xl p-6 transition-all hover:shadow-lg hover:-translate-y-1">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/20 text-accent">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div className="mt-4 text-sm font-semibold">Private Rooms</div>
            <div className="mt-2 text-sm text-black/60 dark:text-white/60 leading-relaxed">
              Only invited friends can join. Your sessions stay private.
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-accent/10 via-purple-500/10 to-cyan-400/10 p-12 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/5 via-purple-500/5 to-cyan-400/5 blur-3xl"
        />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight">Ready to watch together?</h2>
          <p className="mx-auto mt-4 max-w-md text-black/60 dark:text-white/60">
            Download Watch Player now and start your first watch party with friends. It&apos;s free.
          </p>
          <div className="mt-8">
            <a
              className="glow-button inline-flex h-14 items-center justify-center rounded-2xl bg-accent px-8 text-sm font-semibold text-white transition-all"
              href="/download"
            >
              <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Now
            </a>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-8 transition-all hover:shadow-lg">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <div className="text-sm font-semibold">Latest Release</div>
          </div>
          <div className="mt-4 text-2xl font-bold tracking-tight">Watch Player 1.0.0</div>
          <div className="mt-2 text-sm text-black/60 dark:text-white/60">
            Synchronized playback, voice chat, and private rooms.
          </div>
          <div className="mt-6">
            <a
              href="/releases"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-light transition-colors"
            >
              View all releases
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-8 transition-all hover:shadow-lg">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-sm font-semibold">Screenshots</div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="h-20 rounded-xl bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/20 to-cyan-400/20" />
            <div className="h-20 rounded-xl bg-gradient-to-br from-emerald-400/20 via-sky-400/20 to-violet-400/20" />
            <div className="h-20 rounded-xl bg-gradient-to-br from-amber-400/15 via-rose-400/15 to-indigo-400/15" />
          </div>
          <div className="mt-3 text-sm text-black/60 dark:text-white/60">
            Preview the app UI and features.
          </div>
          <div className="mt-6">
            <a
              href="/media"
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-light transition-colors"
            >
              View screenshots
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

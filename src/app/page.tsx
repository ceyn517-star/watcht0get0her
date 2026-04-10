export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <section className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-10 shadow-sm dark:border-white/15 dark:bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-fuchsia-500/20 to-cyan-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-gradient-to-tr from-emerald-400/15 via-sky-400/15 to-violet-400/15 blur-3xl"
        />

        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Watch together.
              <br />
              Talk together.
            </h1>
            <p className="mt-4 max-w-xl text-base text-black/70 dark:text-white/70">
              Watch Player is a Windows app built for long-distance movie nights.
              Create a room, invite friends, stay perfectly in sync, and chat over voice.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
                href="/download"
              >
                Download
              </a>
              <a
                className="inline-flex h-12 items-center justify-center rounded-full border border-black/10 px-6 text-sm font-medium text-black/80 transition-colors hover:bg-black/[.04] dark:border-white/15 dark:text-white/80 dark:hover:bg-white/10"
                href="/faq"
              >
                Read the FAQ
              </a>
            </div>

            <p className="mt-4 text-xs text-black/55 dark:text-white/55">
              Official download is hosted on GoFile.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-black/10 bg-gradient-to-b from-zinc-50 to-white p-6 shadow-sm dark:border-white/15 dark:from-white/5 dark:to-white/0">
              <img
                src="/images/undraw-group-video.svg"
                alt="Friends watching video together remotely"
                className="w-full rounded-2xl"
                width={400}
                height={300}
              />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/15 dark:bg-black">
                  <div className="text-sm font-semibold">Synchronized playback</div>
                  <div className="mt-1 text-sm text-black/65 dark:text-white/65">
                    Everyone stays on the same moment.
                  </div>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-4 dark:border-white/15 dark:bg-black">
                  <div className="text-sm font-semibold">Voice chat</div>
                  <div className="mt-1 text-sm text-black/65 dark:text-white/65">
                    Talk naturally while watching.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-black">
          <div className="text-sm font-semibold">Fast setup</div>
          <div className="mt-2 text-sm text-black/70 dark:text-white/70">
            Download the installer, launch the app, and create a room.
          </div>
        </div>
        <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-black">
          <div className="text-sm font-semibold">Built for movie nights</div>
          <div className="mt-2 text-sm text-black/70 dark:text-white/70">
            Designed for long sessions with friends.
          </div>
        </div>
        <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-black">
          <div className="text-sm font-semibold">Simple sharing</div>
          <div className="mt-2 text-sm text-black/70 dark:text-white/70">
            Send a room code and start.
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/15 dark:bg-black">
          <div className="text-sm font-semibold">Latest release</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight">Watch Player 1.0.0</div>
          <div className="mt-2 text-sm text-black/70 dark:text-white/70">
            Synchronized playback, voice chat, and private rooms.
          </div>
          <div className="mt-6">
            <a
              href="/releases"
              className="text-sm font-medium text-black/80 underline underline-offset-4 hover:text-black dark:text-white/80 dark:hover:text-white"
            >
              View all releases
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm dark:border-white/15 dark:bg-black">
          <div className="text-sm font-semibold">Screenshots</div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="h-20 rounded-xl bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/20 to-cyan-400/20" />
            <div className="h-20 rounded-xl bg-gradient-to-br from-emerald-400/20 via-sky-400/20 to-violet-400/20" />
            <div className="h-20 rounded-xl bg-gradient-to-br from-amber-400/15 via-rose-400/15 to-indigo-400/15" />
          </div>
          <div className="mt-3 text-sm text-black/70 dark:text-white/70">
            Preview the app UI and features.
          </div>
          <div className="mt-6">
            <a
              href="/media"
              className="text-sm font-medium text-black/80 underline underline-offset-4 hover:text-black dark:text-white/80 dark:hover:text-white"
            >
              View screenshots
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

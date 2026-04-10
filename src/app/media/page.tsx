const screenshots = [
  {
    title: "Group Video Experience",
    description: "Watch together with friends, no matter where they are.",
    image: "/images/undraw-group-video.svg",
  },
  {
    title: "Video Streaming",
    description: "Stream your favorite content with synchronized playback.",
    image: "/images/undraw-video-streaming.svg",
  },
  {
    title: "Movie Night",
    description: "Perfect for long-distance movie nights with friends.",
    image: "/images/undraw-movie-night.svg",
  },
];

export default function MediaPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Screenshots</h1>
      <p className="mt-2 max-w-2xl text-base text-black/70 dark:text-white/70">
        A quick look at the Watch Player experience.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {screenshots.map((s) => (
          <div
            key={s.title}
            className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm dark:border-white/15 dark:bg-black"
          >
            <div className="bg-zinc-50 p-4 dark:bg-zinc-900">
              <img
                src={s.image}
                alt={s.title}
                className="h-auto w-full rounded-lg"
                width={400}
                height={300}
              />
            </div>
            <div className="p-5">
              <div className="text-sm font-semibold">{s.title}</div>
              <div className="mt-1 text-sm text-black/65 dark:text-white/65">{s.description}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-black/10 bg-gradient-to-br from-indigo-500/10 via-fuchsia-500/10 to-cyan-400/10 p-8 dark:border-white/15">
        <h2 className="text-xl font-semibold">Real App Screenshots</h2>
        <p className="mt-2 text-sm text-black/70 dark:text-white/70">
          These illustrations show the concept. Once you have the actual Watch Player app running,
          send me 2-4 real screenshots and I'll replace these with your actual UI.
        </p>
        <p className="mt-4 text-xs text-black/60 dark:text-white/60">
          Recommended screenshot sizes: 1920x1080 or 1280x720 (PNG format)
        </p>
      </div>
    </main>
  );
}

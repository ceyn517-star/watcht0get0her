const DOWNLOAD_URL = "https://gofile.io/d/Ettwkd";

export default function FaqPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">FAQ</h1>

      <div className="mt-10 grid gap-6">
        <section className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-black">
          <h2 className="text-lg font-semibold">What is Watch Player?</h2>
          <p className="mt-2 text-sm text-black/70 dark:text-white/70">
            Watch Player is a desktop app that lets you watch videos or listen to music together with your friends remotely,
            while talking over voice chat.
          </p>
        </section>

        <section className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-black">
          <h2 className="text-lg font-semibold">Is it free?</h2>
          <p className="mt-2 text-sm text-black/70 dark:text-white/70">
            Yes. If pricing changes in the future, it will be clearly stated on this website.
          </p>
        </section>

        <section className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-black">
          <h2 className="text-lg font-semibold">Where can I download it?</h2>
          <p className="mt-2 text-sm text-black/70 dark:text-white/70">
            Use the official download link: {" "}
            <a className="underline" href={DOWNLOAD_URL} target="_blank" rel="noreferrer noopener">
              {DOWNLOAD_URL}
            </a>
            .
          </p>
        </section>

        <section className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/15 dark:bg-black">
          <h2 className="text-lg font-semibold">Does it support macOS or Linux?</h2>
          <p className="mt-2 text-sm text-black/70 dark:text-white/70">
            Not yet. The current release is for Windows.
          </p>
        </section>
      </div>
    </main>
  );
}

export function CurrentSection() {
  return (
    <section aria-labelledby="now-heading">
      <h2
        id="now-heading"
        className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-400"
        title="What I'm working on now."
      >
        Now
      </h2>
      <p className="text-sm leading-relaxed text-neutral-600">
        Building with my friend{" "}
        <a
          href="https://www.linkedin.com/in/satyamsingh2003"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="underline cursor-ne-resize">Satyam</span>
        </a>
        . <br />
        Writing about the process.
        <br /> Working on automating growth.
      </p>
    </section>
  );
}

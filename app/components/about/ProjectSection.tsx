export function ProjectSection() {
  return (
    <section aria-labelledby="projects-heading">
      <h2
        id="projects-heading"
        className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-400"
        title="Projects I've shipped"
      >
        Shipped
      </h2>
      <ul className="shipped-list space-y-2">
        <li className="flex items-baseline gap-2">
          <span className="shipped-arrow" aria-hidden>
            ↗
          </span>
          <a
            href="https://www.trygitwrap.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-900 hover:text-neutral-600 hover:underline"
          >
            <span className="text-neutral-900">
              GitHub Wrapped{" "}
              <span className="font-regular text-neutral-600">
                (60k Unique Users)
              </span>
            </span>
          </a>
        </li>
        <li className="flex items-baseline gap-2">
          <span className="shipped-arrow" aria-hidden>
            ↗
          </span>
          <a
            href="https://devpost.com/software/token-turrets"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-900 hover:text-neutral-600 hover:underline"
          >
            <span className="text-neutral-900">
              Token Turrets{" "}
              <span className="font-regular text-neutral-600">
                (Hack the North Winner)
              </span>
            </span>
          </a>
        </li>
        <li className="flex items-baseline gap-2">
          <span className="shipped-arrow" aria-hidden>
            ↗
          </span>
          <a
            href="https://devpost.com/software/scholarly-gayw31"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-900 hover:text-neutral-600 hover:underline"
          >
            <span className="text-neutral-900">
              Scholarly{" "}
              <span className="font-regular text-neutral-600">
                (Anthropic Hackathon 1st Place)
              </span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}

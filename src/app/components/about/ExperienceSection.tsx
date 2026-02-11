export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-heading">
      <h2
        id="experience-heading"
        className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-400"
        title="Past experiences"
      >
        Experience
      </h2>
      <ul className="list-[square] list-outside pl-6 space-y-2">
        <li>
          <div className="flex flex-col sm:flex-row sm:items-baseline">
            <span className="text-neutral-600">
              Software Engineering{" "}
              <span className="font-medium text-neutral-900">
                {" "}
                @ Uber (Incoming)
              </span>
            </span>
          </div>
        </li>
        <li>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
            <span className="text-neutral-600">
              Software Engineering{" "}
              <span className="font-medium text-neutral-900"> @ Shopify</span>
            </span>
          </div>
        </li>
        <li>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
            <span className="text-neutral-600">
              AI Research{" "}
              <span className="font-medium text-neutral-900">
                {" "}
                @ University of Toronto
              </span>
            </span>
          </div>
        </li>
      </ul>
    </section>
  );
}

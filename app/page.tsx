import { KonamiToast } from "./KonamiToast";
import { ICON_PATHS } from "./icons";
import Image from "next/image";
import { StarPulseTrigger } from "@/app/StarPulseTrigger";

export default function Home() {
  return (
    <div className="min-h-screen">
      <KonamiToast />
      <main className="page-reveal mx-auto max-w-[640px] px-6 py-12 sm:px-8 sm:py-16">
        <header className="mb-14 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              Ryan Ning
            </h1>
            <p className="mt-2 text-lg text-neutral-600">
              Software Engineering @ Uber
            </p>
          </div>
          <nav
            className="flex items-center gap-4 pt-1 sm:pt-0"
            aria-label="Social links"
          >
            <a
              href="https://x.com/itsnotryan"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-ne-resize text-neutral-600"
              aria-label="X"
            >
              <svg
                className="size-6 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d={ICON_PATHS.x} />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/ryan-ning"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-ne-resize text-neutral-600"
              aria-label="LinkedIn"
            >
              <svg
                className="size-6 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d={ICON_PATHS.linkedin} />
              </svg>
            </a>
            <a
              id="theme-star"
              href="https://en.wikipedia.org/wiki/Konami_Code"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative cursor-ne-resize"
              aria-label="Konami Code"
            >
              <div className="relative size-6 shrink-0">
                <Image
                  src="/star.svg"
                  alt=""
                  fill
                  className="object-contain"
                  aria-hidden
                />
              </div>
              <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md border border-neutral-200 bg-white px-3 py-2 text-xs text-[#1599FF] shadow-lg opacity-0 transition-opacity group-hover:opacity-100">
                <p>↑ ↑ ↓ ↓ ← → ← → B A</p>
              </div>
            </a>
          </nav>
        </header>

        <section className="mb-8" aria-labelledby="experience-heading">
          <h2
            id="experience-heading"
            className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-400"
            title="where I've been"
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
                  <span className="font-medium text-neutral-900">
                    {" "}
                    @ Shopify
                  </span>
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

        <section className="mb-8" aria-labelledby="projects-heading">
          <h2
            id="projects-heading"
            className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-400"
            title="things I've shipped"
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

        <section className="mb-14" aria-labelledby="now-heading">
          <h2
            id="now-heading"
            className="mb-4 text-xs font-medium uppercase tracking-wider text-neutral-400"
            title="currently"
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
              <span className="underline">Satyam</span>
            </a>
            . <br />
            Writing about the process.
            <br /> Working on automating growth.
          </p>
        </section>

        <footer>
          <nav
            className="flex flex-wrap items-centre items-baseline gap-5 text-sm text-neutral-500 font-medium"
            aria-label="Links"
          >
            <StarPulseTrigger
              tabIndex={-1}
              className="text-neutral-600 bg-transparent p-0 border-0 hover:underline cursor-pointer"
            >
              make things beautiful.{" "}
            </StarPulseTrigger>
          </nav>
        </footer>
      </main>
    </div>
  );
}

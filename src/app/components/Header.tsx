import Image from "next/image";
import { ICON_PATHS } from "../../../public/icons";

export function Header() {
  return (
    <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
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
  );
}

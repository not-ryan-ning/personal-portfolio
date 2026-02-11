"use client";

import { StarPulseTrigger } from "./StarPulseTrigger";

export function Footer() {
  return (
    <footer>
      <StarPulseTrigger>
        <p className="text-neutral-600 bg-transparent p-0 border-0 hover:underline cursor-pointer text-sm font-medium">
          make things beautiful.
        </p>
      </StarPulseTrigger>
    </footer>
  );
}

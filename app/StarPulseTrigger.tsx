"use client";

import React, { useRef } from "react";

type StarPulseTriggerProps = React.ComponentPropsWithoutRef<"button"> & {
  pulseTargetId?: string;
  pulseClassName?: string;
  pulseDurationMs?: number;
};

export function StarPulseTrigger({
  pulseTargetId = "theme-star",
  pulseClassName = "theme-star--pulsing",
  pulseDurationMs = 3500,
  onClick,
  type,
  ...props
}: StarPulseTriggerProps) {
  const timeoutRef = useRef<number | null>(null);

  return (
    <button
      {...props}
      type={type ?? "button"}
      onClick={(e) => {
        onClick?.(e);
        (e.currentTarget as HTMLButtonElement).blur();

        const el = document.getElementById(pulseTargetId);
        if (!el) return;

        // Only start animation if not already playing
        if (el.classList.contains(pulseClassName)) return;

        el.classList.add(pulseClassName);
        el.addEventListener(
          "animationend",
          () => el.classList.remove(pulseClassName),
          { once: true }
        );
        if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
        timeoutRef.current = window.setTimeout(() => {
          el.classList.remove(pulseClassName);
          timeoutRef.current = null;
        }, pulseDurationMs);
      }}
    />
  );
}


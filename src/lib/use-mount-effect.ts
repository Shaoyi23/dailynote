"use client";

/* eslint-disable no-restricted-syntax -- this file is the sanctioned useEffect wrapper */
import { useEffect } from "react";

/**
 * Escape hatch for the project's no-useEffect rule.
 * See `.agents/skills/no-use-effect/SKILL.md` (Rule 4).
 *
 * Use it only for one-time sync with an external system on mount: DOM
 * integration (focus, scroll), third-party widget lifecycles, browser API
 * subscriptions. Never for deriving state, fetching data, or reacting to a
 * user action -- those belong in render or in an event handler.
 */
export function useMountEffect(effect: () => void | (() => void)) {
  // eslint-disable-next-line react-hooks/exhaustive-deps -- mount-only by design
  useEffect(effect, []);
}

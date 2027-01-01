"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

/**
 * Copyright year from the visitor's clock, so it rolls over on
 * 1 January without a redeploy. useSyncExternalStore renders the
 * server snapshot during hydration, then re-renders with the
 * client snapshot, so a prerendered build year is replaced by
 * the visitor's year. (useState + useEffect did not do this: the
 * initial client state already matched the effect's value, React
 * bailed out, and the stale server text stayed in the DOM.)
 */
export default function CurrentYear() {
  const year = useSyncExternalStore(subscribe, getYear, getYear);
  return <span suppressHydrationWarning>{year}</span>;
}

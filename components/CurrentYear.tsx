"use client";

import { useEffect, useState } from "react";

/**
 * Copyright year from the visitor's clock, so it rolls over on
 * 1 January without a redeploy. Server prerender may carry the
 * build year; the effect corrects it on mount.
 */
export default function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function RouteFade({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [enter, setEnter] = useState(true);

  useEffect(() => {
    setEnter(false);
    const id = requestAnimationFrame(() => setEnter(true));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <div className={enter ? "de-route-fade is-in" : "de-route-fade"}>{children}</div>
  );
}

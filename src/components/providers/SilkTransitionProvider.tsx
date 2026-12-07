"use client";

import { createContext, useCallback, useContext } from "react";
import { useRouter } from "next/navigation";

interface SilkTransitionContextValue {
  navigateWithSilk: (href: string) => void;
}

const SilkTransitionContext = createContext<SilkTransitionContextValue | null>(
  null
);

export function useSilkTransition(): SilkTransitionContextValue {
  const ctx = useContext(SilkTransitionContext);
  if (!ctx) {
    throw new Error(
      "useSilkTransition must be used inside SilkTransitionProvider"
    );
  }
  return ctx;
}

export function SilkTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const navigateWithSilk = useCallback(
    (href: string) => {
      if (href.includes("#")) {
        const [pathPart, hashPart] = href.split("#");
        if (!pathPart || pathPart === window.location.pathname) {
          const el = hashPart ? document.getElementById(hashPart) : null;
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            return;
          }
        }
      }
      router.push(href);
    },
    [router]
  );

  return (
    <SilkTransitionContext.Provider value={{ navigateWithSilk }}>
      {children}
    </SilkTransitionContext.Provider>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const AsciiObject = dynamic(() => import("@/components/ui/ascii-object"), {
  ssr: false,
});

// The 3D version pulls in three.js and captures touch drags, so phones and
// tablets keep the text version instead.
const CAN_SHOW_3D = "(min-width: 1024px) and (pointer: fine)";

// Same shape as public/helm.svg, which the 3D version extrudes.
const HELM_TEXT = `                          .==.
                          #@@#
                          %@@%
                          %@@%
                          %@@%
                          =%%=
      .**=           -+*#%@@@@%#*+-           =**.
      *@@@%=      =#@@@@@@@@@@@@@@@@#=      =%@@@*
      .+%@@@%= .+%@@@@@@@@@@@@@@@@@@@@%+. =%@@@%+.
        .+%@@@+%@@@@@%*-: .**. :-*%@@@@@%+@@@%+.
           =+%@@@@@#-     .**.     -#@@@@@%+=
            *@@@@@*.      .**.      .*@@@@@*
           +@@@@%+*+-.    .**.    .-+*+%@@@@+
          :@@@@%. :+*+-.  -##-  .-+*+: .%@@@@:
          *@@@@-    :+***%@@@@%***+:    -@@@@*
          @@@@%       :%@@%++%@@%:       %@@@@
         .@@@@*       =@@#    #@@=       *@@@@.
         .@@@@* .::-=+#@@#    #@@#+=-::. *@@@@.
      :--:@@@@@****+==-#@@%++%@@#-==+****@@@@@:--:
 .+#%@@@@@%@@@@+:.      *@@@@@@*      .:+@@@@%@@@@@%#+.
 +@@@@@@%+-@@@@%.      .+*=--=*+.      .%@@@@-+%@@@@@@+
  =+=-.    +@@@@%.     +*=    =*+     .%@@@@+    .-=+=
            *@@@@%-   =*+.    .+*=   -%@@@@*
             *@@@@@#--*+.      .+*--#@@@@@*
              -%@@@@@@%+:      :+%@@@@@@%-
               .+%@@@@@@@@@%%@@@@@@@@@%+.
                  =%@@@@@@@@@@@@@@@@%=
                 -@@%-+*#%@@@@%#*+-%@@-
                :@@@%              %@@@:
               .%@@@:              :@@@%.
               *@@@-                -@@@*
               =@@=                  =@@=`;

function subscribeToMedia(onChange: () => void) {
  const query = window.matchMedia(CAN_SHOW_3D);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// ThemeToggle keeps the theme as a class on <html>, not in React state.
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function useIdle() {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const start = () => setIdle(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1000);
    return () => clearTimeout(id);
  }, []);
  return idle;
}

export function HeroHelm({ className }: { className?: string }) {
  const canShow3d = useSyncExternalStore(
    subscribeToMedia,
    () => window.matchMedia(CAN_SHOW_3D).matches,
    () => false
  );
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    () => document.documentElement.classList.contains("dark"),
    () => true
  );
  const idle = useIdle();
  const [loaded, setLoaded] = useState(false);
  const show3d = canShow3d && idle;

  return (
    <div
      aria-hidden="true"
      className={cn("@container relative aspect-square select-none", className)}
    >
      {/* Stays visible on phones, while 3D loads, and if WebGL is unavailable. */}
      <pre
        className={cn(
          "absolute inset-0 flex items-center justify-center text-left font-mono text-[2.9cqw] leading-none text-neutral-700 transition-opacity duration-500 dark:text-neutral-300",
          show3d && loaded && "opacity-0"
        )}
      >
        {HELM_TEXT}
      </pre>

      {show3d && (
        <AsciiObject
          src="/helm.svg"
          colored={false}
          color={isDark ? "#e5e5e5" : "#262626"}
          highlight="#ffffff"
          cellSize={8}
          exposure={0.7}
          scale={4.2}
          yOffset={-0.3}
          rotationIntensity={3}
          floatIntensity={1}
          orbitLimit={0.7}
          onLoad={() => setLoaded(true)}
          className={cn(
            "h-full w-full cursor-grab transition-opacity duration-500 active:cursor-grabbing",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      )}
    </div>
  );
}

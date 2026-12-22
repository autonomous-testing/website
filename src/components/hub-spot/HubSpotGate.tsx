import React, { useEffect, useState } from "react";
import { COOKIEBOT_EVENTS, hasHubSpotConsent } from "@site/src/clientModules/hubspotConsent.mjs";

type HubSpotGateProps = {
  /** Button text, e.g. "Show the calendar". */
  cta: string;
  /** Where the content also opens without the embed. */
  href?: string;
  hrefLabel?: string;
  children: React.ReactNode;
};

// HubSpot embeds store marketing data in the browser. They load right away for a
// visitor who allowed that in Cookiebot, and on click for everyone else.
export default function HubSpotGate({ cta, href, hrefLabel, children }: HubSpotGateProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const check = () => {
      const { Cookiebot } = window as typeof window & { Cookiebot?: object };
      if (hasHubSpotConsent(Cookiebot)) setOpen(true);
    };
    check();
    for (const event of COOKIEBOT_EVENTS) window.addEventListener(event, check);
    return () => {
      for (const event of COOKIEBOT_EVENTS) window.removeEventListener(event, check);
    };
  }, []);

  if (open) return <>{children}</>;

  return (
    <div className="my-8 flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-2xl border border-solid border-gray-300 bg-gray-50 p-6 text-center text-gray-900 dark:border-white/20 dark:bg-white/[0.06] dark:text-gray-100">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="min-h-12 cursor-pointer rounded-xl border-0 bg-secondary-wopee px-6 py-3 text-base font-bold font-[inherit] text-white transition-colors hover:bg-[#5e2786] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-wopee dark:bg-primary-wopee dark:text-[#1a1124] dark:hover:bg-[#ffd633] dark:focus-visible:outline-primary-wopee"
      >
        {cta}
      </button>
      <p className="m-0 max-w-md text-sm text-gray-700 dark:text-gray-300">
        It loads from HubSpot, which may store cookies in your browser.
        {href && (
          <>
            {" "}
            You can also{" "}
            <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {hrefLabel}
            </a>
            .
          </>
        )}
      </p>
    </div>
  );
}

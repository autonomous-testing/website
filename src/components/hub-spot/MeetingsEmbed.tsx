import React, { useEffect } from "react";
import HubSpotGate from "./HubSpotGate";

const SCRIPT_SRC = "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";

/** HubSpot booking calendar for a meetings link. */
export default function MeetingsEmbed({ url }: { url: string }) {
  return (
    <HubSpotGate cta="Show the booking calendar" href={url} hrefLabel="open the calendar in a new tab">
      <Calendar url={url} />
    </HubSpotGate>
  );
}

function Calendar({ url }: { url: string }) {
  // The script fills every .meetings-iframe-container once, when it runs.
  useEffect(() => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return <div className="meetings-iframe-container" data-src={`${url}?embed=true`} />;
}

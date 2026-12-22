import React, { useEffect } from "react";
import HubSpotGate from "./HubSpotGate";

const TARGET_ID = "hubspot-form";

/** A HubSpot form rendered by HubSpot's own embed script. */
export default function HubSpotForm({ formId }: { formId: string }) {
  return (
    <HubSpotGate cta="Show the form">
      <EmbeddedForm formId={formId} />
    </HubSpotGate>
  );
}

function EmbeddedForm({ formId }: { formId: string }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js-eu1.hsforms.net/forms/embed/v2.js";
    script.async = true;
    script.onload = () =>
      window.hbspt?.forms.create({
        region: "eu1",
        portalId: "139620033",
        formId,
        target: `#${TARGET_ID}`,
      });
    document.body.appendChild(script);
    return () => {
      script.onload = null;
      script.remove();
    };
  }, [formId]);

  return <div id={TARGET_ID} className="my-5 min-h-[320px]" />;
}

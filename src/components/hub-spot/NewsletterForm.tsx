import React, { useState } from "react";
import Link from "@docusaurus/Link";

const SUBMIT_URL =
  "https://api-eu1.hsforms.com/submissions/v3/integration/submit/139620033/307c72af-1a09-45b0-90d0-21e73ec2cbc3";

// Posts straight to the HubSpot newsletter form: the embed script stores marketing
// data in the browser before the visitor has allowed it.
export default function NewsletterForm(): JSX.Element {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [{ objectTypeId: "0-1", name: "email", value: email.trim() }],
          context: {
            pageUri: window.location.origin + window.location.pathname,
            pageName: document.title,
          },
        }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <p role="status" className="m-0 font-semibold text-green-800">
        Thanks for subscribing.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-gray-900">
        Email
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-12 w-full min-w-0 rounded-lg border border-solid border-gray-400 bg-white px-4 text-base font-[inherit] text-gray-900 placeholder:text-gray-500 focus:outline focus:outline-2 focus:outline-offset-1 focus:outline-secondary-wopee"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="min-h-12 cursor-pointer rounded-lg border-0 bg-secondary-wopee px-6 text-base font-semibold font-[inherit] text-white transition-colors hover:bg-[#5e2786] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-wopee disabled:opacity-70"
      >
        {state === "sending" ? "Sending…" : "Subscribe"}
      </button>
      <p
        role={state === "error" ? "alert" : undefined}
        className={`m-0 text-sm ${state === "error" ? "font-semibold text-red-700" : "text-gray-700"}`}
      >
        {state === "error" ? (
          "That didn't go through. Check your e-mail address and try again."
        ) : (
          <>
            Unsubscribe anytime.{" "}
            <Link to="/privacy/" className="text-gray-700 underline underline-offset-2 hover:text-gray-900">
              Privacy
            </Link>
          </>
        )}
      </p>
    </form>
  );
}

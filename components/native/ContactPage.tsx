"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { Section } from "@/components/Layout";
import { Prose, SectionBody } from "./copy";

export function ContactPage({ content, config }: NativeRouteProps) {
  const strings = uiStringsFor(config.language);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setStatus(strings.contactSending);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
          path: "/contact/",
        }),
      });
      if (!response.ok) throw new Error("store");
      setStatus(strings.contactStored);
      form.reset();
    } catch {
      setStatus(strings.contactFailed);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <a className="ss-skip" href="#main">
        {strings.skip}
      </a>
      <SiteHeader config={config} />
      <main id="main">
        <header className="page-head">
          <h1>{content.h1}</h1>
          <Prose text={content.heroText} />
        </header>
        <Section id="write" title={strings.contactTitle}>
          <form className="contact-form" data-shipsite-contact onSubmit={onSubmit}>
            <label>
              {strings.contactName}
              <input name="name" type="text" autoComplete="name" maxLength={80} />
            </label>
            <label>
              {strings.contactEmail}
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              {strings.contactMessage}
              <textarea name="message" required rows={6} maxLength={4000} />
            </label>
            <button type="submit" className="ss-primary" disabled={busy} aria-busy={busy}>
              {busy ? strings.contactSending : strings.contactSend}
            </button>
            <p data-shipsite-status role="status" aria-live="polite">
              {status}
            </p>
          </form>
        </Section>
        {content.sections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title}>
            <SectionBody section={section} />
          </Section>
        ))}
      </main>
      <SiteFooter config={config} />
    </>
  );
}

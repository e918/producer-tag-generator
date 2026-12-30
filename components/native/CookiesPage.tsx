import type { NativeRouteProps } from "./registry";
import { Section } from "@/components/Layout";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function CookiesPage(props: NativeRouteProps) {
  const { content } = props;
  const [cookies, affiliation] = content.sections;
  return (
    <PageShell {...props} className="page-legal page-cookies">
      <header className="legal-head">
        <h1>{content.h1}</h1>
        {content.heroText ? <p>{renderCopy(content.heroText)}</p> : null}
      </header>
      {cookies ? (
        <Section id={cookies.id} title={cookies.title} className="cookie-main">
          <SectionBody section={cookies} />
        </Section>
      ) : null}
      {affiliation ? (
        <aside className="cookie-aside">
          <Section id={affiliation.id} title={affiliation.title}>
            <SectionBody section={affiliation} />
          </Section>
        </aside>
      ) : null}
    </PageShell>
  );
}

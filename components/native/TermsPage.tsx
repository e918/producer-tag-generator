import type { NativeRouteProps } from "./registry";
import { Section } from "@/components/Layout";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function TermsPage(props: NativeRouteProps) {
  const { content } = props;
  return (
    <PageShell {...props} className="page-legal page-terms">
      <header className="legal-head">
        <h1>{content.h1}</h1>
        {content.heroText ? <p>{renderCopy(content.heroText)}</p> : null}
      </header>
      <ol className="legal-clauses">
        {content.sections.map((section) => (
          <li key={section.id}>
            <Section id={section.id} title={section.title}>
              <SectionBody section={section} />
            </Section>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}

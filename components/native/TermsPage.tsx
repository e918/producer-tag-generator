import type { NativeRouteProps } from "./registry";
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
            <section id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <SectionBody section={section} />
            </section>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}

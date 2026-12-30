import type { NativeRouteProps } from "./registry";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function PrivacyPage(props: NativeRouteProps) {
  const { content } = props;
  return (
    <PageShell {...props} className="page-legal page-privacy">
      <header className="legal-head">
        <h1>{content.h1}</h1>
        {content.heroText ? <p>{renderCopy(content.heroText)}</p> : null}
      </header>
      <div className="legal-notes">
        {content.sections.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            <SectionBody section={section} />
          </section>
        ))}
      </div>
    </PageShell>
  );
}

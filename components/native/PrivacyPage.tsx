import type { NativeRouteProps } from "./registry";
import { Section } from "@/components/Layout";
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
      <dl className="legal-notes">
        {content.sections.map((section) => (
          <div key={section.id}>
            <Section id={section.id} title={section.title}>
              <SectionBody section={section} />
            </Section>
          </div>
        ))}
      </dl>
    </PageShell>
  );
}

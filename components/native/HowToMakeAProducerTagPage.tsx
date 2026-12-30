import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { Faq, Section } from "@/components/Layout";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function HowToMakeAProducerTagPage(props: NativeRouteProps) {
  const { content, config } = props;
  const strings = uiStringsFor(config.language);
  const lead = content.sections[0];
  const rest = content.sections.slice(1);
  return (
    <PageShell {...props} className="page-guide">
      <header className="guide-head">
        <h1>{content.h1}</h1>
        {content.heroText ? <p>{renderCopy(content.heroText)}</p> : null}
        <p className="guide-paths">
          <a className="guide-path" href="/">{strings.generate}</a>
          <a href="/what-is-a-producer-tag/">{strings.whatIs}</a>
        </p>
      </header>
      {lead ? (
        <Section id={lead.id} title={lead.title}>
          <SectionBody section={lead} />
        </Section>
      ) : null}
      <div className="guide-grid">
        {rest.map((section) => (
          <Section key={section.id} id={section.id} title={section.title}>
            <SectionBody section={section} />
          </Section>
        ))}
      </div>
      {content.faq?.length ? (
        <Section id="faq" title={strings.faqTitle}>
          <Faq items={content.faq} />
        </Section>
      ) : null}
      <p className="page-return">
        <a href="/">{strings.generate}</a>
      </p>
    </PageShell>
  );
}

import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { Faq, Section } from "@/components/Layout";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function ComparePlugmytagPage(props: NativeRouteProps) {
  const { content, config } = props;
  const strings = uiStringsFor(config.language);
  return (
    <PageShell {...props} className="page-compare page-compare-pmt">
      <header className="compare-head compare-head-desk">
        <h1>{content.h1}</h1>
        {content.heroText ? <p>{renderCopy(content.heroText)}</p> : null}
      </header>
      {content.sections.map((section) => (
        <Section key={section.id} id={section.id} title={section.title} className="compare-row">
          <SectionBody section={section} />
        </Section>
      ))}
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

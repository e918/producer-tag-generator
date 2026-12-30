import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { Faq, Section } from "@/components/Layout";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function CompareTagyourbeatPage(props: NativeRouteProps) {
  const { content, config } = props;
  const strings = uiStringsFor(config.language);
  const [theirs, ours, table] = content.sections;
  return (
    <PageShell {...props} className="page-compare page-compare-tyb">
      <header className="compare-head">
        <h1>{content.h1}</h1>
        {content.heroText ? <p>{renderCopy(content.heroText)}</p> : null}
      </header>
      <div className="compare-pair">
        {theirs ? (
          <Section id={theirs.id} title={theirs.title}>
            <SectionBody section={theirs} />
          </Section>
        ) : null}
        {ours ? (
          <Section id={ours.id} title={ours.title}>
            <SectionBody section={ours} />
          </Section>
        ) : null}
      </div>
      {table ? (
        <Section id={table.id} title={table.title}>
          <SectionBody section={table} />
        </Section>
      ) : null}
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

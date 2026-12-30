import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { Faq, Section } from "@/components/Layout";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function WhatIsAProducerTagPage(props: NativeRouteProps) {
  const { content, config } = props;
  const strings = uiStringsFor(config.language);
  return (
    <PageShell {...props} className="page-define">
      <header className="define-head">
        <h1>{content.h1}</h1>
        {content.heroText ? <p className="define-lede">{renderCopy(content.heroText)}</p> : null}
      </header>
      <ol className="define-stack">
        {content.sections.map((section, index) => (
          <li key={section.id}>
            <Section id={section.id} title={section.title}>
              <span className="define-n">{index + 1}</span>
              <SectionBody section={section} />
            </Section>
          </li>
        ))}
      </ol>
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

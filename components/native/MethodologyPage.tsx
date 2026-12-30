import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { Faq, Section } from "@/components/Layout";
import { PageShell } from "./PageShell";
import { renderCopy, SectionBody } from "./copy";

export function MethodologyPage(props: NativeRouteProps) {
  const { content, config } = props;
  const strings = uiStringsFor(config.language);
  const [voices, reverb, placement] = content.sections;
  return (
    <PageShell {...props} className="page-method">
      <header className="method-head">
        <h1>{content.h1}</h1>
        {content.heroText ? <p>{renderCopy(content.heroText)}</p> : null}
      </header>
      {voices ? (
        <Section id={voices.id} title={voices.title} className="method-voices">
          <SectionBody section={voices} />
        </Section>
      ) : null}
      <div className="method-split">
        {reverb ? (
          <Section id={reverb.id} title={reverb.title}>
            <SectionBody section={reverb} />
          </Section>
        ) : null}
        {placement ? (
          <Section id={placement.id} title={placement.title}>
            <SectionBody section={placement} />
          </Section>
        ) : null}
      </div>
      {content.faq?.length ? (
        <Section id="faq" title={strings.faqTitle}>
          <Faq items={content.faq} />
        </Section>
      ) : null}
      <p className="page-return">
        <a href="/producer-tag-maker/">{strings.generate}</a>
      </p>
    </PageShell>
  );
}

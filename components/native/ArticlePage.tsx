import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { Faq, Section } from "@/components/Layout";
import { SectionBody } from "./copy";

export function ArticlePage({ content, config }: NativeRouteProps) {
  const strings = uiStringsFor(config.language);
  return (
    <>
      <a className="ss-skip" href="#main">
        {strings.skip}
      </a>
      <SiteHeader config={config} />
      <main id="main">
        <header className="page-head">
          <h1>{content.h1}</h1>
        </header>
        {content.sections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title}>
            <SectionBody section={section} />
          </Section>
        ))}
        {content.faq?.length ? (
          <Section id="faq" title={strings.faqTitle}>
            <Faq items={content.faq} />
          </Section>
        ) : null}
      </main>
      <SiteFooter config={config} />
    </>
  );
}

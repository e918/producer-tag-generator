import type { NativeRouteProps } from "./registry";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { uiStringsFor } from "@/lib/ui-strings";
import { Faq, HeroTool, Section } from "@/components/Layout";
import { ProducerTagTool } from "./ProducerTagTool";
import { SectionBody } from "./copy";

export function HomePage({ content, config }: NativeRouteProps) {
  const strings = uiStringsFor(config.language);
  return (
    <>
      <a className="ss-skip" href="#main">
        {strings.skip}
      </a>
      <SiteHeader config={config} />
      <main id="main">
        <h1 className="tool-title">{content.h1}</h1>
        <section id="tool" aria-labelledby="tool-heading">
          <h2 id="tool-heading" className="ss-sr">
            {content.h1}
          </h2>
          <ProducerTagTool strings={strings} />
        </section>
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

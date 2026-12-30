import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { Faq, HeroTool } from "@/components/Layout";
import { ProducerTagTool } from "./ProducerTagTool";
import { SectionBody, sectionHeadingId } from "./copy";

export function FreeProducerTagMakerPage({ content, config }: NativeRouteProps) {
  const strings = uiStringsFor(config.language);
  return (
    <>
      <a className="ss-skip" href="#main">{strings.skip}</a>
      <SiteHeader config={config} />
      <main id="main">
        <HeroTool id="maker" title={content.h1}>
          <ProducerTagTool strings={strings} showSample={false} />
        </HeroTool>
        {content.sections.map((section) => {
          const id = sectionHeadingId(section.id);
          return (
            <section key={section.id} id={id} className="ss-section" aria-labelledby={`${id}-title`}>
              <div className="ss-container">
                <h2 id={`${id}-title`}>{section.title}</h2>
                <SectionBody section={section} />
              </div>
            </section>
          );
        })}
        {content.faq?.length ? (
          <section id="faq" className="ss-section" aria-labelledby="faq-title">
            <div className="ss-container">
              <h2 id="faq-title">{strings.faqTitle}</h2>
              <Faq items={content.faq} />
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter config={config} />
    </>
  );
}

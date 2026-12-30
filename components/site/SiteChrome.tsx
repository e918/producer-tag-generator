"use client";

import { usePathname } from "next/navigation";
import type { SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import { AccountArea } from "@/components/AccountArea";
import { Footer, Header } from "@/components/Layout";

export function SiteHeader({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  const strings = uiStringsFor(config.language);
  const pathname = usePathname();
  const path = currentPath || pathname || "/";
  const links = config.nav ?? [];
  return (
    <Header
      className="site-header"
      menuLabel={strings.menuOpen}
      brand={(
        <a className="brand" href="/" aria-label={config.brandName}>
          {config.brandLogo ? <img src={config.brandLogo} alt="" width={32} height={32} /> : null}
          <span>{config.brandName}</span>
        </a>
      )}
      links={links.map((link) => (
        <a key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined}>
          {link.label}
        </a>
      ))}
      actions={<AccountArea />}
    />
  );
}

export function SiteFooter({ config }: { config: SiteConfig }) {
  const strings = uiStringsFor(config.language);
  const groups = config.footerGroups ?? [];
  return (
    <Footer
      className="site-footer"
      smallprint={(
        <>
          {config.footerNote ? <p className="footer-note">{config.footerNote}</p> : null}
          <p className="footer-note"><a href="https://shipsite.ai">{strings.footerCredit}</a></p>
        </>
      )}
    >
      {groups.map((group) => (
        <nav key={group.title} aria-label={group.title}>
          <strong>{group.title}</strong>
          {group.links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
      ))}
    </Footer>
  );
}

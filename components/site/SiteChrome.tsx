"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import type { SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import { AccountArea } from "@/components/AccountArea";

export function SiteHeader({ config, currentPath }: { config: SiteConfig; currentPath?: string }) {
  const strings = uiStringsFor(config.language);
  const pathname = usePathname();
  const path = currentPath || pathname || "/";
  const [open, setOpen] = useState(false);
  const links = config.nav ?? [];
  return (
    <header className="site-header">
      <a className="brand" href="/">
        {config.brandLogo ? <img src={config.brandLogo} alt="" width={32} height={32} /> : null}
        <span>{config.brandName}</span>
      </a>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((value) => !value)}>
        {open ? strings.menuClose : strings.menuOpen}
      </button>
      <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <AccountArea />
      </nav>
    </header>
  );
}

export function SiteFooter({ config }: { config: SiteConfig }) {
  const strings = uiStringsFor(config.language);
  const groups = config.footerGroups ?? [];
  return (
    <footer className="site-footer">
      {groups.map((group) => (
        <div key={group.title} className="footer-groups">
          <strong>{group.title}</strong>
          <div>
            {group.links.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </div>
        </div>
      ))}
      {config.footerNote ? <p>{config.footerNote}</p> : null}
      <p><a href="https://shipsite.ai">{strings.footerCredit}</a></p>
    </footer>
  );
}

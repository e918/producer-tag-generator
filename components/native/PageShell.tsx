import type { ReactNode } from "react";
import type { NativeRouteProps } from "./registry";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

export function PageShell({
  config,
  children,
  className,
}: NativeRouteProps & { children: ReactNode; className: string }) {
  const strings = uiStringsFor(config.language);
  return (
    <div className={className}>
      <a className="ss-skip" href="#main">
        {strings.skip}
      </a>
      <SiteHeader config={config} />
      <main id="main">{children}</main>
      <SiteFooter config={config} />
    </div>
  );
}

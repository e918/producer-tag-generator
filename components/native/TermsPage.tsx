import type { NativeRouteProps } from "./registry";
import { ArticlePage } from "./ArticlePage";

export function TermsPage(props: NativeRouteProps) {
  return <ArticlePage {...props} />;
}

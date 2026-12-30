import type { NativeRouteProps } from "./registry";
import { ArticlePage } from "./ArticlePage";

export function CookiesPage(props: NativeRouteProps) {
  return <ArticlePage {...props} />;
}

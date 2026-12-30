import type { NativeRouteProps } from "./registry";
import { ArticlePage } from "./ArticlePage";

export function AboutPage(props: NativeRouteProps) {
  return <ArticlePage {...props} />;
}

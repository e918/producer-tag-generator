import type { ComponentType } from "react";

import type { Route, SiteConfig } from "../../lib/site-config";

import type { PageContent } from "../../lib/content";

import { HomePage } from "./HomePage";
import { AboutPage } from "./AboutPage";
import { ComparePlugmytagPage } from "./ComparePlugmytagPage";
import { CompareTagyourbeatPage } from "./CompareTagyourbeatPage";
import { ContactPage } from "./ContactPage";
import { CookiesPage } from "./CookiesPage";
import { FreeProducerTagMakerPage } from "./FreeProducerTagMakerPage";
import { HowToMakeAProducerTagPage } from "./HowToMakeAProducerTagPage";
import { MethodologyPage } from "./MethodologyPage";
import { PrivacyPage } from "./PrivacyPage";
import { ProducerTagMakerPage } from "./ProducerTagMakerPage";
import { TermsPage } from "./TermsPage";
import { WhatIsAProducerTagPage } from "./WhatIsAProducerTagPage";

// AUTO-COMPOSED by the per-route native authoring pass — entries are
// merged per route from each accepted patch; hand edits are overwritten.
// An unregistered route renders the deterministic composition.

export type NativeRouteProps = {
  route: Route;
  content: PageContent;
  config: SiteConfig;
};

export const nativeRoutes: Record<string, ComponentType<NativeRouteProps>> = {
  "/": HomePage,
  "/about/": AboutPage,
  "/compare/plugmytag/": ComparePlugmytagPage,
  "/compare/tagyourbeat/": CompareTagyourbeatPage,
  "/contact/": ContactPage,
  "/cookies/": CookiesPage,
  "/free-producer-tag-maker/": FreeProducerTagMakerPage,
  "/how-to-make-a-producer-tag/": HowToMakeAProducerTagPage,
  "/methodology/": MethodologyPage,
  "/privacy/": PrivacyPage,
  "/producer-tag-maker/": ProducerTagMakerPage,
  "/terms/": TermsPage,
  "/what-is-a-producer-tag/": WhatIsAProducerTagPage,
};


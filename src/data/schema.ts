import { SITE, type Faq } from "./site";

const abs = (path: string) => new URL(path, SITE.url).toString();

export const ORG_ID = `${SITE.url}/#organization`;
export const SITE_ID = `${SITE.url}/#website`;
export const AUTHOR_ID = `${SITE.url}/#author`;

export function organization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: abs("/"),
    logo: { "@type": "ImageObject", url: abs("/RajSSO/logo-square.png"), width: 512, height: 512 },
    email: SITE.email,
  };
}

export function website() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: SITE.name,
    alternateName: ["SSO ID Guide", "RajSSO Guide"],
    url: abs("/"),
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function author() {
  return {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: SITE.author.name,
    url: SITE.author.url,
    jobTitle: "Web developer",
    sameAs: [SITE.author.url, "https://github.com/devxkamlesh"],
    worksFor: { "@id": ORG_ID },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function article(opts: {
  path: string;
  headline: string;
  description: string;
  image?: string;
  datePublished?: string;
}) {
  return {
    "@type": "Article",
    "@id": `${abs(opts.path)}#article`,
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: abs(opts.path),
    image: abs(opts.image ?? SITE.ogImage),
    datePublished: opts.datePublished ?? "2026-09-16",
    dateModified: SITE.lastChecked,
    inLanguage: "en-IN",
    author: { "@id": AUTHOR_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function faqPage(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": [organization(), website(), author(), ...nodes] };
}

import { siteData } from "../data/site";

export type SchemaPageType = "home" | "local" | "service" | "about" | "blog" | "article" | "other";

export interface SchemaBreadcrumb {
  name: string;
  url: string;
}

export interface SchemaArticle {
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  section?: string;
  tags?: readonly string[];
  image?: string;
  wordCount?: number;
  timeRequired?: string;
}

export interface SchemaOptions {
  title: string;
  description: string;
  url: string;
  image?: string;
  areaServed?: string | readonly string[];
  pageType?: SchemaPageType;
  article?: SchemaArticle;
  breadcrumbs?: readonly SchemaBreadcrumb[];
  serviceName?: string;
  serviceDescription?: string;
}

const DEFAULT_IMAGE = siteData.defaultOgImage;

export function createSchema({
  title,
  description,
  url,
  image = DEFAULT_IMAGE,
  areaServed = "Indonesia",
  pageType = "other",
  article,
  breadcrumbs,
  serviceName = "Jasa Pembuatan Website",
  serviceDescription,
}: SchemaOptions) {
  const servedAreas = Array.isArray(areaServed) ? [...areaServed] : [areaServed as string];
  const includeService = pageType === "home" || pageType === "local" || pageType === "service";
  const includeOfferCatalog = pageType === "home" || pageType === "local";
  const toAbsolute = (path: string) => new URL(path, siteData.url).href;
  const fullImage = toAbsolute(image);
  const organizationId = `${siteData.url}/#organization`;
  const businessId = `${siteData.url}/#business`;
  const websiteId = `${siteData.url}/#website`;
  const personId = `${siteData.url}/#rayhan-nurahman`;
  const profileUrl = toAbsolute(siteData.profile.url);
  const articleId = `${url}#article`;

  const contactPoint = {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: siteData.contact.phone,
    email: siteData.contact.email,
    areaServed: "ID",
    availableLanguage: ["Indonesian"],
  };

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteData.name,
      url: siteData.url,
      logo: toAbsolute(siteData.logo),
      image: fullImage,
      founder: { "@id": personId },
      contactPoint,
      sameAs: [
        siteData.social.instagram,
        siteData.social.linkedin,
        siteData.social.website,
        siteData.social.googleBusiness,
      ],
    },
    {
      "@type": "Person",
      "@id": personId,
      name: siteData.profile.name,
      url: profileUrl,
      jobTitle: siteData.profile.jobTitle,
      worksFor: { "@id": organizationId },
      sameAs: [siteData.social.website, siteData.social.github, siteData.social.linkedin],
    },
    {
      "@type": "ProfessionalService",
      "@id": businessId,
      name: siteData.name,
      image: fullImage,
      url: siteData.url,
      telephone: siteData.contact.phone,
      email: siteData.contact.email,
      description: siteData.defaultDescription,
      priceRange: "Rp2.000.000 - Rp8.500.000",
      address: {
        "@type": "PostalAddress",
        streetAddress: siteData.contact.streetAddress,
        addressLocality: siteData.contact.addressLocality,
        addressRegion: siteData.contact.addressRegion,
        postalCode: siteData.contact.postalCode,
        addressCountry: siteData.contact.addressCountry,
      },
      areaServed: servedAreas.map((name) => ({ "@type": "Place", name })),
      founder: { "@id": personId },
      contactPoint,
      sameAs: [
        siteData.social.instagram,
        siteData.social.linkedin,
        siteData.social.website,
        siteData.social.googleBusiness,
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteData.url,
      name: siteData.name,
      description: siteData.defaultDescription,
      inLanguage: "id-ID",
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": websiteId },
      inLanguage: "id-ID",
      primaryImageOfPage: { "@type": "ImageObject", url: fullImage },
      ...(article ? { mainEntity: { "@id": articleId } } : { about: { "@id": businessId } }),
    },
  ];

  if (article) {
    graph.push({
      "@type": "BlogPosting",
      "@id": articleId,
      headline: article.headline,
      description: article.description,
      datePublished: article.datePublished,
      dateModified: article.dateModified ?? article.datePublished,
      author:
        article.authorName === siteData.profile.name
          ? { "@id": personId }
          : { "@type": "Person", name: article.authorName },
      publisher: { "@id": organizationId },
      image: { "@type": "ImageObject", url: toAbsolute(article.image ?? image) },
      mainEntityOfPage: { "@id": `${url}#webpage` },
      inLanguage: "id-ID",
      ...(article.section ? { articleSection: article.section } : {}),
      ...(article.tags?.length ? { keywords: article.tags.join(", ") } : {}),
      ...(article.wordCount ? { wordCount: article.wordCount } : {}),
      ...(article.timeRequired ? { timeRequired: article.timeRequired } : {}),
    });
  }

  if (breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: toAbsolute(crumb.url),
      })),
    });
  }

  if (includeService) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: serviceName,
      ...(serviceDescription ? { description: serviceDescription } : {}),
      serviceType: "Website Development",
      url,
      provider: { "@id": businessId },
      areaServed: servedAreas.map((name) => ({ "@type": "Place", name })),
      ...(includeOfferCatalog
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `Layanan ${siteData.name}`,
              itemListElement: siteData.services.map((service) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: service.name,
                  description: service.description,
                },
                url: toAbsolute(`/layanan/${service.slug}/`),
              })),
            },
          }
        : {}),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

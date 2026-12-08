import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import RelatedContent from "@/components/RelatedContent";
import AuthorCard from "@/components/AuthorCard";
import { tips, getTipBySlug, getAllTips } from "@/data/tips";
import { blogPosts } from "@/data/blog";
import { aanraders, SHADOWED_GUIDE_SLUGS } from "@/data/aanraders";

export async function generateMetadata({ params }) {
  const tip = getTipBySlug(params.slug);

  if (!tip) {
    return {
      title: "Tips",
      description: "Smart home tips en uitleg voor een stabiele slimme woning.",
    };
  }

  return {
    title: tip.seoTitle || tip.title,
    description: tip.description,
    alternates: {
      canonical: `https://www.slimhuiswonen.nl/tips/${tip.slug}`,
    },
    openGraph: {
      title: tip.seoTitle || tip.title,
      description: tip.description,
      url: `https://www.slimhuiswonen.nl/tips/${tip.slug}`,
      images: [{ url: `https://www.slimhuiswonen.nl${tip.image}` }],
    },
  };
}

// optional maar fijn als je static builds gebruikt
export async function generateStaticParams() {
  return getAllTips().map((t) => ({ slug: t.slug }));
}

export default function TipPage({ params }) {
  const tip = getTipBySlug(params.slug);
  if (!tip) return notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.slimhuiswonen.nl" },
      { "@type": "ListItem", position: 2, name: "Tips & Uitleg", item: "https://www.slimhuiswonen.nl/tips" },
      { "@type": "ListItem", position: 3, name: tip.title, item: `https://www.slimhuiswonen.nl/tips/${tip.slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tip.title,
    description: tip.description,
    image: `https://www.slimhuiswonen.nl${tip.image}`,
    author: {
      "@type": "Person",
      name: "Hafid",
      url: "https://www.slimhuiswonen.nl/over",
    },
    publisher: {
      "@type": "Organization",
      name: "SlimHuisWonen.nl",
      url: "https://www.slimhuiswonen.nl",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.slimhuiswonen.nl/tips/${tip.slug}`,
    },
    ...(tip.datePublished && { datePublished: tip.datePublished }),
    dateModified: tip.dateModified || "2026-04-27",
  };

  const relatedItems = (tip.related || [])
    .map((slug) => {
      const tipItem = tips.find((p) => p && p.slug === slug && p.available);
      if (tipItem) return { ...tipItem, basePath: "tips" };

      const blogItem = blogPosts.find((p) => p.slug === slug && p.available);
      if (blogItem) return { ...blogItem, basePath: "blog" };

      const guideItem = aanraders.find(
        (g) => g.slug === slug && !SHADOWED_GUIDE_SLUGS.has(g.slug)
      );
      if (guideItem) return { ...guideItem, basePath: "aanraders" };

      return null;
    })
    .filter(Boolean);

  return (
    <>
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {tip.faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(tip.faqSchema) }}
        />
      )}

      <main className="section">
        <div className="container article">
          {/* ✅ zelfde banner + blur effect als blog */}
          {tip.image && (
            <div className="blogBanner" style={{ "--blog-bg": `url(${tip.image})` }}>
              <div
                className="blogBannerBlur blogBannerBlurLeft"
                style={{ backgroundImage: "var(--blog-bg)" }}
              />
              <div
                className="blogBannerBlur blogBannerBlurRight"
                style={{ backgroundImage: "var(--blog-bg)" }}
              />
              <div className="blogBannerInner compact">
                <Image
                  src={tip.image}
                  alt={tip.title}
                  fill
                  priority
                  className="blogBannerImg"
                  sizes="100vw"
                />
              </div>
            </div>
          )}

          <p className="muted small" style={{ marginBottom: "0.75rem" }}>
            <Link href="/tips">Tips & Uitleg</Link> / {tip.title}
          </p>

          {tip.category && <div className="blogCategoryBadge">{tip.category}</div>}

          <h1>{tip.title}</h1>

          {tip.description && <p className="section-intro">{tip.description}</p>}

          <p className="muted small" style={{ marginBottom: "0.5rem" }}>
            {tip.datePublished && (
              <>
                Gepubliceerd op{" "}
                <time dateTime={tip.datePublished}>
                  {new Date(tip.datePublished).toLocaleDateString("nl-NL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                {" "}·{" "}
              </>
            )}
            Bijgewerkt: april 2026
          </p>

          <hr />

          {tip.content}

          <AuthorCard />

          {/* ✅ Verder lezen (cards + placeholders) */}
          <RelatedContent items={relatedItems} basePath="tips" />
        </div>
      </main>

      <Footer />
    </>
  );
}
import { BlogView } from "@/components/blog/BlogView";
import { JsonLd } from "@/components/JsonLd";
import { getAllPosts, postTypes, type PostType } from "@/lib/blog";
import { absoluteUrl, site } from "@/lib/site";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

export function BlogListing({ type }: { type?: PostType }) {
  const all = getAllPosts();
  const path = type ? `/blog/${postTypes[type].slug}/` : "/blog/";
  const title = type ? postTypes[type].plural : "Blog";
  const description = type
    ? postTypes[type].description
    : "Artigos, notícias e aparições na mídia da Dra. Cristiane Fairbanks sobre direito de família, sucessões, imóveis e educação.";
  const crumbs = type
    ? [{ name: "Início", path: "/" }, { name: "Blog", path: "/blog/" }, { name: postTypes[type].plural }]
    : [{ name: "Início", path: "/" }, { name: "Blog" }];

  return (
    <>
      <JsonLd
        data={graph(
          {
            ...webPageSchema({ path, name: `${title} | ${site.name}`, description, type: "CollectionPage" }),
            hasPart: all
              .filter((p) => !type || p.type === type)
              .slice(0, 20)
              .map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(`/blog/${p.slug}/`), datePublished: p.date })),
          },
          breadcrumbSchema(crumbs),
        )}
      />
      <BlogView variant="revista" type={type} />
    </>
  );
}

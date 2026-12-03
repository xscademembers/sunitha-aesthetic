import type { Metadata } from "next";
import { IvoryBlog } from "@/components/home/IvoryBlog";
import { JsonLd } from "@/components/JsonLd";
import { getBlogPostsSorted } from "@/data/blogs";
import { absUrl, breadcrumbJsonLd, pageMetadata, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Aesthetic Blog | Plastic Surgery Guides in Visakhapatnam",
  description:
    "November blog series from Dr. Sunita Ghanta: two SEO guides every week covering rhinoplasty, gynecomastia, liposuction, mommy makeover, hair transplant, breast augmentation, Morpheus8 and eyelid surgery in Visakhapatnam.",
  path: "/blog",
  image: "/images/blog/eyelid-surgery-guide.jpg",
  keywords: [
    "plastic surgery blog Visakhapatnam",
    "aesthetic clinic Vizag blog",
    "rhinoplasty guide Visakhapatnam",
    "liposuction recovery tips",
    "mommy makeover Vizag",
    "hair transplant Visakhapatnam",
    "Dr Sunita Ghanta blog",
  ],
});

export default function BlogPage() {
  const posts = getBlogPostsSorted();

  const blogListJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Blog`,
    description:
      "Weekly aesthetic surgery and recovery guides from Dr. Sunita Ghanta in Visakhapatnam.",
    url: absUrl("/blog"),
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absUrl("/"),
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      image: absUrl(post.heroImage),
      url: absUrl(`/blog/${post.slug}`),
      author: {
        "@type": "Person",
        name: post.author,
      },
    })),
  };

  return (
    <>
      <JsonLd data={blogListJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <IvoryBlog posts={posts} />
    </>
  );
}

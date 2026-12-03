"use client";

import Link from "next/link";
import type { BlogPost } from "@/data/blogs";
import { FillImage } from "./FillImage";
import { IvoryCta, IvoryShell } from "./IvoryShell";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function groupByWeek(posts: BlogPost[]) {
  const weeks = new Map<string, BlogPost[]>();
  for (const post of posts) {
    const list = weeks.get(post.weekLabel) ?? [];
    list.push(post);
    weeks.set(post.weekLabel, list);
  }
  return [...weeks.entries()];
}

export function IvoryBlog({ posts }: { posts: BlogPost[] }) {
  const featured = posts[0];
  const weeks = groupByWeek(posts);

  return (
    <IvoryShell>
      <main id="main-content">
        <div className="home-band-white">
          <div className="home-wrap pt-3 pb-6 sm:pt-4 sm:pb-8 lg:pt-6 lg:pb-10">
            <section className="neo rounded-[24px] p-5 sm:rounded-[40px] sm:p-7 lg:px-12 lg:py-9">
              <div className="grid items-stretch gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
                <div className="flex flex-col justify-center">
                  <div className="home-kicker mb-4 font-ui sm:mb-5">Clinic journal</div>
                  <h1 className="home-display mb-4 text-[clamp(36px,8.4vw,72px)] font-extralight leading-[0.96] tracking-[-0.03em] text-black sm:mb-5">
                    Two posts a week.
                    <br />
                    <em className="font-light italic text-maroon">All November.</em>
                  </h1>
                  <p className="home-display mb-6 max-w-[430px] text-[16px] font-light leading-[1.62] text-pretty text-black sm:mb-7 sm:text-[19px]">
                    Eight SEO-focused aesthetic guides from Dr. Sunita Ghanta in Visakhapatnam —
                    published twice weekly through November to help you plan procedures with clearer
                    expectations.
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-black/10 pt-5 font-ui text-[11px] uppercase tracking-[0.14em] text-black">
                    <span>4 weeks · 8 articles</span>
                    <span>Visakhapatnam focused</span>
                    <span>AI-generated covers</span>
                  </div>
                </div>

                {featured && (
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="neo neo-press neo-media relative isolate block min-h-[320px] overflow-hidden rounded-[22px] bg-maroon sm:min-h-[400px] sm:rounded-[32px] lg:min-h-[460px]"
                  >
                    <FillImage
                      src={featured.heroImage}
                      alt={featured.heroAlt}
                      priority
                      className="object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                      <span className="inline-flex rounded-full bg-white/95 px-3.5 py-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-black">
                        Latest · {featured.weekLabel}
                      </span>
                      <h2 className="home-display mt-3 mb-2 max-w-[520px] text-[clamp(22px,4vw,34px)] font-light leading-[1.15] text-pretty text-white">
                        {featured.title}
                      </h2>
                      <p className="home-display mb-4 hidden max-w-[480px] text-[15px] font-light leading-[1.55] text-pretty text-white/90 sm:block">
                        {featured.excerpt}
                      </p>
                      <span className="font-ui text-[11px] uppercase tracking-[0.14em] text-white">
                        Read article →
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </section>
          </div>
        </div>

        <section className="home-band-maroon py-12 lg:py-20">
          <div className="home-wrap">
            <div className="home-on-maroon mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
              <div>
                <div className="home-kicker mb-3 font-ui sm:mb-4">November archive</div>
                <h2 className="home-display m-0 text-[clamp(32px,6vw,54px)] font-extralight leading-[1.04] tracking-[-0.025em]">
                  Every week, two focused reads.
                </h2>
              </div>
              <p className="home-display m-0 max-w-[300px] text-[16px] font-light leading-[1.65] text-pretty">
                Face, body, breast, hair and non-surgical skin — covered across the full month.
              </p>
            </div>

            <div className="flex flex-col gap-10 sm:gap-14">
              {weeks.map(([weekLabel, weekPosts]) => (
                <div key={weekLabel}>
                  <div className="home-on-maroon mb-5 flex items-end justify-between gap-4">
                    <h3 className="home-display m-0 text-[clamp(22px,4vw,32px)] font-light leading-[1.15]">
                      {weekLabel}
                    </h3>
                    <span className="shrink-0 font-ui text-[11px] uppercase tracking-[0.14em] text-white/70">
                      {weekPosts.length} posts
                    </span>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    {weekPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="neo neo-press group overflow-hidden rounded-[24px] sm:rounded-[32px]"
                      >
                        <div className="neo-media relative aspect-[16/10] overflow-hidden bg-maroon">
                          <FillImage
                            src={post.heroImage}
                            alt={post.heroAlt}
                            className="object-center"
                          />
                          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-black">
                            {post.category}
                          </span>
                        </div>
                        <div className="px-5 py-5 sm:px-7 sm:py-7">
                          <div className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-white px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.12em] text-black"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h4 className="home-display mt-4 mb-3 text-[22px] font-light leading-[1.25] text-pretty text-black sm:text-[26px]">
                            {post.title}
                          </h4>
                          <p className="home-display mb-5 text-[15px] font-light leading-[1.6] text-pretty text-black">
                            {post.excerpt}
                          </p>
                          <div className="flex items-center justify-between font-ui text-[11px] uppercase tracking-[0.14em] text-maroon">
                            <span>
                              {formatDate(post.publishedAt)} · {post.readTime}
                            </span>
                            <span>Read →</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <IvoryCta
          kicker="Questions from your reading?"
          title={
            <>
              Bring them to a
              <br />
              <em className="font-light italic text-maroon">private consult.</em>
            </>
          }
          body="Articles help you prepare. A personal assessment with Dr. Sunita turns that preparation into a clear plan for your face or body."
        />
      </main>
    </IvoryShell>
  );
}

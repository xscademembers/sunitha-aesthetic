"use client";

import Link from "next/link";
import type { BlogPost } from "@/data/blogs";
import { FaqAccordion } from "./FaqAccordion";
import { FillImage } from "./FillImage";
import { IvoryCta, IvoryShell } from "./IvoryShell";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function IvoryBlogPost({
  post,
  related,
}: {
  post: BlogPost;
  related: BlogPost[];
}) {
  return (
    <IvoryShell>
      <main id="main-content">
        <div className="home-band-white">
          <div className="home-wrap pt-3 pb-6 sm:pt-4 sm:pb-8 lg:pt-6 lg:pb-10">
            <section className="neo rounded-[24px] p-5 sm:rounded-[40px] sm:p-7 lg:px-12 lg:py-9">
              <Link
                href="/blog"
                className="home-text-link mb-6 inline-flex w-fit font-ui text-[12px] uppercase tracking-[0.12em] text-black"
              >
                ← All blog posts
              </Link>
              <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-10">
                <div className="flex flex-col justify-center">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="home-kicker font-ui">{post.category}</span>
                    <span className="font-ui text-[11px] uppercase tracking-[0.16em] text-black/55">
                      {post.readTime}
                    </span>
                  </div>
                  <h1 className="home-display mb-4 text-[clamp(32px,6.4vw,54px)] font-extralight leading-[1.02] tracking-[-0.03em] text-black">
                    {post.title}
                  </h1>
                  <p className="home-display mb-6 max-w-[520px] text-[16px] font-light leading-[1.65] text-pretty text-black sm:text-[17px]">
                    {post.excerpt}
                  </p>
                  <dl className="grid grid-cols-1 gap-x-5 gap-y-4 border-t border-black/10 pt-5 min-[420px]:grid-cols-2">
                    <div>
                      <dt className="font-ui text-[10px] uppercase tracking-[0.16em] text-maroon">
                        Published
                      </dt>
                      <dd className="home-display mt-1.5 text-[15px] font-light text-black">
                        {formatDate(post.publishedAt)}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-ui text-[10px] uppercase tracking-[0.16em] text-maroon">
                        Author
                      </dt>
                      <dd className="home-display mt-1.5 text-[15px] font-light text-black">
                        {post.author}
                      </dd>
                    </div>
                  </dl>
                </div>
                <div className="neo neo-media relative min-h-[260px] overflow-hidden rounded-[22px] bg-maroon aspect-[16/10] sm:min-h-[320px] sm:rounded-[32px] lg:aspect-auto lg:h-full lg:min-h-[420px]">
                  <FillImage
                    src={post.heroImage}
                    alt={post.heroAlt}
                    priority
                    className="object-center"
                  />
                </div>
              </div>
            </section>
          </div>
        </div>

        <article className="home-band-white py-12 lg:py-20">
          <div className="home-wrap">
            <div className="mx-auto max-w-[860px]">
              <div className="home-kicker mb-4 font-ui">Start here</div>
              <p className="home-display mb-6 text-[clamp(22px,3.6vw,34px)] font-light leading-[1.4] text-pretty text-black sm:mb-8">
                {post.intro}
              </p>
              {post.relatedServiceHref && post.relatedServiceLabel && (
                <p className="mb-10 sm:mb-14">
                  <Link
                    href={post.relatedServiceHref}
                    className="home-text-link inline-flex font-ui text-[12px] uppercase tracking-[0.14em] text-maroon"
                  >
                    {post.relatedServiceLabel} →
                  </Link>
                </p>
              )}

              <div className="flex flex-col gap-6 sm:gap-8">
                {post.sections.map((section, index) => (
                  <section
                    key={section.heading}
                    className="neo rounded-[24px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10"
                  >
                    <div className="grid gap-5 lg:grid-cols-[180px_1fr] lg:gap-10">
                      <div>
                        <span className="home-display text-[40px] font-extralight leading-none text-maroon/35 sm:text-[48px]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div>
                        <h2 className="home-display mt-0 mb-4 text-[clamp(24px,4vw,36px)] font-light leading-[1.2] text-black">
                          {section.heading}
                        </h2>
                        <div className="space-y-4">
                          {section.paragraphs.map((paragraph) => (
                            <p
                              key={paragraph}
                              className="home-display m-0 text-[16px] font-light leading-[1.7] text-pretty text-black sm:text-[17px]"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                        {section.bullets && (
                          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                            {section.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="neo-inset flex gap-3 rounded-[18px] px-4 py-3.5 text-[14px] font-light leading-[1.5] text-black"
                              >
                                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-maroon" />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </section>
                ))}
              </div>

              <section className="neo mt-8 rounded-[24px] p-5 sm:mt-10 sm:rounded-[32px] sm:p-8 lg:p-10">
                <div className="home-kicker mb-4 font-ui">Key takeaways</div>
                <h2 className="home-display mt-0 mb-5 text-[clamp(24px,4vw,36px)] font-light leading-[1.2] text-black">
                  What to remember before you book.
                </h2>
                <ul className="grid gap-3">
                  {post.takeaways.map((item) => (
                    <li
                      key={item}
                      className="neo-inset flex gap-3 rounded-[18px] px-4 py-3.5 text-[15px] font-light leading-[1.55] text-black"
                    >
                      <span className="mt-[8px] size-1.5 shrink-0 rounded-full bg-maroon" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="home-display mt-6 mb-0 text-[16px] font-light leading-[1.7] text-pretty text-black sm:text-[17px]">
                  {post.closing}
                </p>
                {post.relatedServiceHref && post.relatedServiceLabel && (
                  <Link
                    href={post.relatedServiceHref}
                    className="home-text-link mt-6 inline-flex font-ui text-[12px] uppercase tracking-[0.14em] text-maroon"
                  >
                    {post.relatedServiceLabel} →
                  </Link>
                )}
              </section>

              {post.faqs && post.faqs.length > 0 && (
                <section className="mt-8 sm:mt-10">
                  <div className="mb-5 sm:mb-6">
                    <div className="home-kicker mb-3 font-ui">FAQ</div>
                    <h2 className="home-display mt-0 mb-0 text-[clamp(24px,4vw,36px)] font-light leading-[1.2] text-black">
                      Common questions about this procedure.
                    </h2>
                  </div>
                  <FaqAccordion
                    items={post.faqs.map((faq) => ({
                      q: faq.question,
                      a: faq.answer,
                    }))}
                  />
                </section>
              )}
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="home-band-maroon py-12 lg:py-20">
            <div className="home-wrap">
              <div className="home-on-maroon mb-8 text-center sm:mb-10">
                <div className="home-kicker mx-auto mb-4 font-ui">Keep reading</div>
                <h2 className="home-display mx-auto mt-0 mb-0 max-w-[640px] text-[clamp(32px,6vw,54px)] font-extralight leading-[1.04] tracking-[-0.025em]">
                  More articles from the clinic.
                </h2>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="neo neo-press overflow-hidden rounded-[24px] sm:rounded-[32px]"
                  >
                    <div className="neo-media relative aspect-[16/10] overflow-hidden bg-maroon">
                      <FillImage src={item.heroImage} alt={item.heroAlt} className="object-center" />
                    </div>
                    <div className="px-5 py-5 sm:px-7 sm:py-7">
                      <span className="font-ui text-[10px] uppercase tracking-[0.16em] text-maroon">
                        {item.category}
                      </span>
                      <h3 className="home-display mt-3 mb-3 text-[22px] font-light leading-[1.25] text-black sm:text-[26px]">
                        {item.title}
                      </h3>
                      <span className="font-ui text-[11px] uppercase tracking-[0.14em] text-maroon">
                        Read article →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <IvoryCta
          kicker="Ready for personal advice?"
          title={
            <>
              Book a calm consult
              <br />
              <em className="font-light italic text-maroon">in Visakhapatnam.</em>
            </>
          }
          body="Bring the questions this article raised. Dr. Sunita will map what fits your anatomy, timeline and expectations — with no pressure to decide the same day."
        />
      </main>
    </IvoryShell>
  );
}

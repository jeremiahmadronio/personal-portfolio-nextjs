import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { type BlogPost } from "@/lib/blog";

export default function BlogPostClient({
  post,
  nextPost,
}: {
  post: BlogPost;
  nextPost: BlogPost;
}) {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-white text-[#062035]">
      {/* Soft Sky-Blue Header Band with subtle bottom wave */}
      <section className="relative w-full bg-[#eaf4fb] pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-[740px] px-6 sm:px-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[13px] font-bold text-[#0e476e] transition-colors hover:text-[#062035]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Blog</span>
          </Link>

          <h1 className="mt-6 text-[2.35rem] sm:text-[3.1rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]">
            {post.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] sm:text-[17px] leading-[1.65] text-[#062035]/72">
            {post.excerpt}
          </p>
          <p className="mt-5 text-[12.5px] text-[#062035]/62">
            <span className="font-extrabold text-[#062035]">
              Jeremiah Madronio
            </span>{" "}
            · {post.readTime} · {post.tags}
          </p>
        </div>

        {/* Clean soft wave transition into white article body */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[28px] w-full sm:h-[38px]"
        >
          <path
            d="M0 24 C360 44, 760 2, 1140 28 C1290 38, 1380 20, 1440 24 V44 H0 Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      {/* Clean Editorial Article Body */}
      <article className="mx-auto max-w-[740px] px-6 sm:px-10 pt-10 pb-20 sm:pt-12 sm:pb-24">
        <div className="space-y-4 text-[16px] leading-[1.78] text-[#062035]/80">
          {post.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-[1.45rem] sm:text-[1.65rem] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#062035]">
                {section.heading}
              </h2>

              {section.body && (
                <div className="mt-3 space-y-3.5 text-[16px] leading-[1.78] text-[#062035]/80">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}

              {section.code && (
                <div className="mt-5">
                  <pre className="overflow-x-auto rounded-2xl bg-[#e5ebf1] px-5 py-5 text-[13px] sm:text-[13.5px] leading-[1.65] text-[#062035]">
                    <code>{section.code.snippet}</code>
                  </pre>
                  {section.code.caption && (
                    <p className="mt-2 text-[12px] text-[#062035]/52">
                      {section.code.caption}
                    </p>
                  )}
                </div>
              )}

              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[16px] leading-[1.7] text-[#062035]/80 marker:text-[#0e476e]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.afterBody && (
                <div className="mt-4 space-y-3.5 text-[16px] leading-[1.78] text-[#062035]/80">
                  {section.afterBody.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Tiny wavy sky-blue divider + Read next link */}
        <div className="mt-14 pt-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 14"
            fill="none"
            className="h-3.5 w-28 text-[#89c2e6]"
          >
            <path
              d="M2 7 Q15 1, 28 7 T54 7 T80 7 T106 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <Link
            href={`/blog/${nextPost.slug}`}
            className="group mt-5 flex items-center justify-between gap-4 py-2"
          >
            <div>
              <p className="text-[12px] font-semibold text-[#062035]/55">
                Read next
              </p>
              <p className="mt-0.5 text-[1.25rem] sm:text-[1.4rem] font-extrabold tracking-[-0.02em] text-[#062035] transition-colors group-hover:text-[#0e476e]">
                {nextPost.title}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#062035] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </main>
  );
}

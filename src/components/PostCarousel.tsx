"use client";

import { useEffect, useRef, useState } from "react";
import { bindScrollReveal } from "@/components/ScrollReveal";

type PostCarouselCard = {
  slug: string;
  title: string;
  description: string;
  category: string;
  cover: string;
};

const PAGE_SIZE = 3;

function pagesOf(posts: PostCarouselCard[]): PostCarouselCard[][] {
  const pages: PostCarouselCard[][] = [];
  for (let i = 0; i < posts.length; i += PAGE_SIZE) {
    pages.push(posts.slice(i, i + PAGE_SIZE));
  }
  return pages.length > 0 ? pages : [[]];
}

export default function PostCarousel({ posts }: { posts: PostCarouselCard[] }) {
  const pages = pagesOf(posts);
  const pageCount = pages.length;
  const [page, setPage] = useState(0);
  const pageWidth = 100 / pageCount;
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = revealRef.current;
    if (!el) return;
    return bindScrollReveal(el);
  }, []);

  return (
    <div ref={revealRef} data-de-reveal-root="">
    <section className="de-post-carousel">
      <div className="de-post-carousel-container">
        <div className="de-post-carousel-header">
          <div className="de-post-carousel-heading">
            <div className="de-post-carousel-eyebrow">Stay Updated</div>
            <h2 className="de-post-carousel-title">Latest News & Updates</h2>
            <p className="de-post-carousel-description">
              Follow our journey as we forge new partnerships, launch product
              updates, and collaborate on groundbreaking research.
            </p>
          </div>
          <div className="de-carousel-arrows">
            <button
              className="de-carousel-arrow de-carousel-prev"
              type="button"
              aria-label="Previous blog posts"
              disabled={page === 0}
              onClick={() => setPage((current) => Math.max(0, current - 1))}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              className="de-carousel-arrow de-carousel-next"
              type="button"
              aria-label="Next blog posts"
              disabled={page === pageCount - 1}
              onClick={() =>
                setPage((current) => Math.min(pageCount - 1, current + 1))
              }
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="de-carousel-viewport">
          <div
            className="de-carousel-track"
            style={{
              width: `${pageCount * 100}%`,
              transform: `translateX(${-pageWidth * page}%)`,
            }}
          >
            {pages.map((group, index) => (
              <div
                key={index}
                className="de-carousel-page"
                style={{ width: `${pageWidth}%`, flex: `0 0 ${pageWidth}%` }}
              >
                {group.map((post) => (
                  <a
                    key={post.slug}
                    className="de-blog-slide-card"
                    href={`/blog/${post.slug}/`}
                  >
                    <div className="de-blog-slide-image">
                      {post.cover ? (
                        <img src={post.cover} alt="" loading="lazy" />
                      ) : null}
                    </div>
                    <div className="de-blog-slide-content">
                      <div className="de-blog-slide-category">
                        {post.category} {" | "}
                        <span>Blog</span>
                      </div>
                      <h3 className="de-blog-slide-title">{post.title}</h3>
                      <p className="de-blog-slide-description">
                        {post.description}
                      </p>
                      <div className="de-blog-read-more">
                        Read Article
                        <span className="de-blog-read-arrow">→</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="de-carousel-progress">
          <div
            className="de-carousel-progress-bar"
            style={{
              width: `${pageWidth}%`,
              transform: `translateX(${100 * page}%)`,
            }}
          />
        </div>
      </div>
    </section>
    </div>
  );
}

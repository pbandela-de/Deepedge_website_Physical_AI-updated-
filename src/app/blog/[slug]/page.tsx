import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPost,
  groupToc,
  listPostSlugs,
  neighborPosts,
  otherPosts,
} from "@/lib/blog";
import { siteUrl } from "@/lib/seo";
import ArticleToc from "./ArticleToc";
import BlogNewsletter from "./BlogNewsletter";
import "./post.css";

export function generateStaticParams() {
  return listPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `${siteUrl()}/blog/${slug}/`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      images: post.cover ? [{ url: post.cover }] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const toc = groupToc(post.headings);
  const sidebarPosts = otherPosts(slug, 4);
  const related = otherPosts(
    slug,
    3,
    sidebarPosts.map((item) => item.slug)
  );
  const { prev, next } = neighborPosts(slug);
  const pageUrl = `${siteUrl()}/blog/${slug}/`;
  const share = encodeURIComponent(pageUrl);
  const shareTitle = encodeURIComponent(post.title);
  const metaBits = [post.date, post.readTime].filter(Boolean).join(" · ");

  return (
    <article className="de-article">
      <div className="de-article-shell">
        <h1 className="de-article-page-title">{post.title}</h1>
        <nav className="de-article-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/blog/">Blog</Link>
          <span aria-hidden="true">›</span>
          <span>{post.category}</span>
        </nav>

        <div className="de-article-layout">
          <div className="de-article-main">
            <header className="de-article-hero">
              <div className="de-article-hero-copy">
                <p className="de-article-pill">{post.category}</p>
                <h1 className="de-article-title">{post.title}</h1>
                {post.description ? (
                  <p className="de-article-dek">{post.description}</p>
                ) : null}
                <div className="de-article-byline">
                  <span className="de-article-avatar" aria-hidden="true">
                    de
                  </span>
                  <div>
                    <p className="de-article-author">By DeepEdge AI</p>
                    <p className="de-article-author-meta">
                      {post.category} · Blog
                      {metaBits ? ` · ${metaBits}` : ""}
                    </p>
                  </div>
                </div>
              </div>
              {post.cover ? (
                <div className="de-article-cover">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.cover} alt="" />
                </div>
              ) : null}
            </header>

            <div
              className="de-article-body"
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            <div className="de-article-actions">
              <div className="de-article-share">
                <span>Share this post:</span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                >
                  <i className="fab fa-linkedin-in" aria-hidden="true" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${share}&text=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on X"
                >
                  <i className="fab fa-x-twitter" aria-hidden="true" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${share}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                >
                  <i className="fab fa-facebook-f" aria-hidden="true" />
                </a>
              </div>
              <nav className="de-article-pager" aria-label="Post navigation">
                {prev ? (
                  <Link href={`/blog/${prev.slug}/`}>Previous Post</Link>
                ) : null}
                {next ? (
                  <Link href={`/blog/${next.slug}/`}>Next Post</Link>
                ) : null}
                <Link href="/blog/">All Posts</Link>
              </nav>
            </div>

            {related.length > 0 ? (
              <section
                className="de-article-related"
                aria-labelledby="related-heading"
              >
                <div className="de-article-related-head">
                  <h2 id="related-heading">Related Posts</h2>
                  <Link href="/blog/">View all posts</Link>
                </div>
                <div className="de-article-related-grid">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}/`}
                      className="de-article-related-card"
                    >
                      {item.cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.cover} alt="" />
                      ) : null}
                      <small>{item.category}</small>
                      <strong>{item.title}</strong>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="de-article-rail">
            {toc.length > 0 ? (
              <nav className="de-article-toc" aria-label="On this page">
                <h2>On this page</h2>
                <ol className="de-post-toc-nav">
                  {toc.map((group) => (
                    <li key={group.item.id}>
                      <a href={`#${group.item.id}`}>{group.item.text}</a>
                      {group.children.length > 0 ? (
                        <ol>
                          {group.children.map((child, childIndex) => (
                            <li key={child.id}>
                              <a href={`#${child.id}`}>
                                {/pillar/i.test(group.item.text)
                                  ? `${childIndex + 1}. ${child.text}`
                                  : child.text}
                              </a>
                            </li>
                          ))}
                        </ol>
                      ) : null}
                    </li>
                  ))}
                </ol>
                <ArticleToc
                  ids={toc.flatMap((group) => [
                    group.item.id,
                    ...group.children.map((child) => child.id),
                  ])}
                />
              </nav>
            ) : null}

            {sidebarPosts.length > 0 ? (
              <section className="de-article-others" aria-labelledby="others-heading">
                <h2 id="others-heading">Other Posts</h2>
                <ul>
                  {sidebarPosts.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/blog/${item.slug}/`}>
                        <small>{item.category}</small>
                        <strong>{item.title}</strong>
                        {item.description ? <span>{item.description}</span> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <BlogNewsletter />
          </aside>
        </div>
      </div>
    </article>
  );
}

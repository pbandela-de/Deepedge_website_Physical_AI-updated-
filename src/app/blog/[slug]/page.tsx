import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, listPostSlugs, listPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/seo";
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
  const others = listPosts().filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="de-post">
      <div className="de-post-inner">
        <nav className="de-post-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>›</span>
          <Link href="/blog/">Blog</Link>
          <span>›</span>
          <span>{post.category}</span>
        </nav>
        <header className="de-post-hero">
          <span className="de-post-chip">{post.category}</span>
          <h1>{post.title}</h1>
          {post.description && <p className="de-post-deck">{post.description}</p>}
          <p className="de-post-byline">
            By {post.author} · DeepEdge.ai Blog
          </p>
        </header>
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="de-post-cover" src={post.cover} alt={post.title} />
        )}
        <div
          className="de-post-body"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        <footer className="de-post-foot">
          <Link href="/blog/">← All posts</Link>
        </footer>
        {others.length > 0 && (
          <section className="de-post-related">
            <h2>Related posts</h2>
            <div className="de-post-related-grid">
              {others.map((o) => (
                <Link key={o.slug} href={`/blog/${o.slug}/`}>
                  <strong>{o.title}</strong>
                  <small>{o.category}</small>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

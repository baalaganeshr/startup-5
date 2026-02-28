import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { posts } from "@/data/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-accent-blue"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        {/* Tags */}
        <div className="mt-6 sm:mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-blue/10 px-3 py-0.5 text-xs font-medium text-accent-blue"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="mt-6 font-[var(--font-heading)] text-3xl font-bold leading-tight tracking-wider sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-text-muted">
          <span className="flex items-center gap-2">
            <User size={14} />
            {post.author}
          </span>
          <span className="flex items-center gap-2">
            <Calendar size={14} />
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-2">
            <Clock size={14} />
            {post.readTime}
          </span>
        </div>

        {/* Divider */}
        <div className="mt-6 sm:mt-8 h-px bg-gradient-to-r from-accent-blue/40 via-accent-teal/20 to-transparent" />

        {/* Content */}
        <div
          className="prose prose-invert mt-10 max-w-none
            prose-headings:font-[var(--font-subheading)] prose-headings:font-semibold prose-headings:tracking-wide
            prose-h2:text-2xl prose-h2:text-text-primary prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:text-text-primary prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-text-muted prose-p:leading-relaxed
            prose-strong:text-text-primary prose-strong:font-semibold
            prose-a:text-accent-blue prose-a:no-underline hover:prose-a:underline
            prose-blockquote:border-accent-blue prose-blockquote:bg-secondary/40 prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-blockquote:text-text-muted prose-blockquote:italic
            prose-ol:text-text-muted prose-ul:text-text-muted
            prose-li:marker:text-accent-teal
            prose-code:text-accent-teal prose-code:bg-secondary/60 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5
            prose-pre:bg-secondary prose-pre:border prose-pre:border-glass-border prose-pre:rounded-xl"
          dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
        />

        {/* Bottom Nav */}
        <div className="mt-10 sm:mt-16 border-t border-glass-border pt-6 sm:pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent-blue transition-colors hover:text-accent-teal"
          >
            <ArrowLeft size={16} />
            All Articles
          </Link>
        </div>
      </div>
    </article>
  );
}

/** Minimal markdown → HTML for blog content (no external deps) */
function markdownToHtml(md: string): string {
  let html = md
    // Code blocks
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
    // Headers
    .replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>")
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    // Blockquotes
    .replace(/^> (.+)$/gm, "<blockquote><p>$1</p></blockquote>")
    // Bold & italic
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    // Inline code
    .replace(/`(.+?)`/g, "<code>$1</code>")
    // Links
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, "<li>$1</li>")
    // Unordered lists
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    // Paragraphs (lines with content not already wrapped)
    .replace(/^(?!<[hbloup]|<li|<pre|<code)(.+)$/gm, "<p>$1</p>");

  // Wrap consecutive <li> in <ul>
  html = html.replace(/(<li>[\s\S]*?<\/li>)/g, "<ul>$1</ul>");
  // Clean up multiple <ul> wrapping
  html = html.replace(/<\/ul>\s*<ul>/g, "");

  return html;
}

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ChevronRight,
  User,
  Sparkles,
  ArrowRight,
  Dumbbell,
  Tag,
} from "lucide-react";
import { getPublishedBlogBySlug } from "@/app/api/server/blogApis";
import BlogShareButtons from "@/components/BlogShareButtons";

export const dynamic = "force-dynamic";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate Dynamic SEO Metadata for search engines
 */
export async function generateMetadata(
  { params }: BlogDetailPageProps,
  _parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).toLowerCase().trim();
  const { blog } = await getPublishedBlogBySlug(cleanSlug);

  if (!blog) {
    return {
      title: "Article Not Found | GYMON Blog",
      description: "The requested fitness blog article could not be found or has been moved.",
    };
  }

  const title = blog.seo?.metaTitle || blog.title;
  const description = blog.seo?.metaDescription || blog.excerpt || `Read ${blog.title} on GYMON.`;
  const canonicalUrl = blog.seo?.canonicalUrl || `https://gymon.in/blog/${blog.slug}`;
  const ogImageUrl = blog.seo?.ogImage || blog.featuredImage || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80";

  return {
    title: `${title} | GYMON`,
    description,
    keywords: [
      blog.category,
      blog.seo?.focusKeyword || "",
      "GYMON fitness blog",
      "workout tips",
      "gym workouts India",
    ].filter(Boolean),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: blog.seo?.ogTitle || title,
      description: blog.seo?.ogDescription || description,
      url: `https://gymon.in/blog/${blog.slug}`,
      siteName: "GYMON",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: blog.featuredImageAlt || blog.title,
        },
      ],
      type: "article",
      publishedTime: blog.publishedAt,
      authors: [blog.author || "GYMON Editorial Team"],
      section: blog.category,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.seo?.ogTitle || title,
      description: blog.seo?.ogDescription || description,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const cleanSlug = decodeURIComponent(slug).toLowerCase().trim();
  const { blog, relatedBlogs } = await getPublishedBlogBySlug(cleanSlug);

  if (!blog) {
    notFound();
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Recently";
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const articleUrl = `https://gymon.in/blog/${blog.slug}`;

  // Article JSON-LD Structured Data for Google rich results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt || blog.seo?.metaDescription,
    image: [blog.featuredImage || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80"],
    datePublished: blog.publishedAt || blog.createdAt,
    dateModified: blog.createdAt,
    author: {
      "@type": "Person",
      name: blog.author || "GYMON Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "GYMON",
      logo: {
        "@type": "ImageObject",
        url: "https://gymon.in/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    articleSection: blog.category,
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100">
      {/* Inject Article JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* TOP NAVIGATION BREADCRUMB BAR */}
      <div className="border-b border-slate-900 bg-[#090d16]/80 backdrop-blur-md sticky top-20 z-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs">
          <Link
            href="/blog"
            className="inline-flex items-center space-x-1.5 text-slate-400 hover:text-[#00b4d8] font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Articles</span>
          </Link>

          {/* Breadcrumb path */}
          <nav aria-label="Breadcrumb" className="hidden sm:flex items-center space-x-1.5 text-slate-500 font-medium truncate max-w-md">
            <Link href="/" className="hover:text-slate-300">Home</Link>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            <Link href="/blog" className="hover:text-slate-300">Blog</Link>
            <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
            <span className="text-[#00b4d8] font-semibold truncate">{blog.category}</span>
          </nav>
        </div>
      </div>

      {/* MAIN ARTICLE ARTICLE CONTAINER */}
      <main className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <article className="max-w-3xl mx-auto space-y-8">
          {/* 1. ARTICLE HEADER */}
          <header className="space-y-4">
            {/* Category badge */}
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#00b4d8]/10 text-[#00b4d8] border border-[#00b4d8]/30">
                <Tag className="w-3 h-3 mr-1" />
                {blog.category}
              </span>
            </div>

            {/* H1 Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.2]">
              {blog.title}
            </h1>

            {/* Sub-headline / Excerpt teaser */}
            {blog.excerpt && (
              <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed">
                {blog.excerpt}
              </p>
            )}

            {/* Author, Publish Date, Reading Time */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#00b4d8] to-teal-400 flex items-center justify-center text-[#070a13] font-black text-xs shadow-md">
                  {blog.author ? blog.author.charAt(0) : "G"}
                </div>
                <div>
                  <div className="text-white font-bold">{blog.author || "GYMON Editorial"}</div>
                  <div className="text-[11px] text-slate-500">Fitness & Training Writer</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{formatDate(blog.publishedAt)}</span>
                </div>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-slate-500" />
                  <span>{blog.readingTimeMinutes || 4} min read</span>
                </div>
              </div>
            </div>
          </header>

          {/* 2. FEATURED IMAGE */}
          {blog.featuredImage && (
            <figure className="space-y-2">
              <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
                <img
                  src={blog.featuredImage}
                  alt={blog.featuredImageAlt || blog.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {blog.featuredImageAlt && (
                <figcaption className="text-center text-xs text-slate-500 italic">
                  {blog.featuredImageAlt}
                </figcaption>
              )}
            </figure>
          )}

          {/* 3. SOCIAL SHARING BUTTONS */}
          <BlogShareButtons title={blog.title} url={articleUrl} />

          {/* 4. FULL FORMATTED ARTICLE CONTENT */}
          <div
            className="blog-article-content prose prose-invert prose-lg max-w-none text-slate-300 leading-relaxed space-y-5
              [&>h2]:text-2xl [&>h2]:sm:text-3xl [&>h2]:font-black [&>h2]:text-white [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:tracking-tight [&>h2]:border-b [&>h2]:border-slate-800/80 [&>h2]:pb-2
              [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-white [&>h3]:mt-6 [&>h3]:mb-3
              [&>p]:text-slate-300 [&>p]:leading-relaxed [&>p]:mb-4 [&>p]:text-sm [&>p]:sm:text-base
              [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>ul]:my-4 [&>ul]:text-slate-300
              [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:space-y-2 [&>ol]:my-4 [&>ol]:text-slate-300
              [&>blockquote]:border-l-4 [&>blockquote]:border-[#00b4d8] [&>blockquote]:pl-4 [&>blockquote]:py-1 [&>blockquote]:italic [&>blockquote]:text-slate-300 [&>blockquote]:bg-slate-900/60 [&>blockquote]:rounded-r-xl [&>blockquote]:my-6
              [&>table]:w-full [&>table]:border-collapse [&>table]:my-6 [&>table]:text-xs [&>table]:border [&>table]:border-slate-800
              [&>table_th]:bg-slate-900 [&>table_th]:text-white [&>table_th]:p-3 [&>table_th]:border [&>table_th]:border-slate-800 [&>table_th]:font-bold
              [&>table_td]:p-3 [&>table_td]:border [&>table_td]:border-slate-800 [&>table_td]:text-slate-300
              [&>a]:text-[#00b4d8] [&>a]:font-semibold [&>a]:underline [&>a]:hover:text-[#0096c7]
              [&_img]:rounded-2xl [&_img]:border [&_img]:border-slate-800 [&_img]:my-6"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* 5. BOTTOM SOCIAL SHARE & TAGS */}
          <div className="pt-8 border-t border-slate-800/80">
            <BlogShareButtons title={blog.title} url={articleUrl} />
          </div>

          {/* 6. CALL TO ACTION BOX (Internal link to service) */}
          <div className="bg-gradient-to-r from-slate-900 via-[#0a1224] to-slate-900 border border-[#00b4d8]/30 rounded-3xl p-8 sm:p-10 my-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00b4d8]/10 rounded-full blur-[70px] pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#00b4d8]/10 text-[#00b4d8] text-xs font-bold border border-[#00b4d8]/30">
                  <Dumbbell className="w-3.5 h-3.5" />
                  <span>Work Out Anywhere in India</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Ready to put your training into action?
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 max-w-lg">
                  Explore thousands of premium fitness centers, CrossFit boxes, and strength gyms with GYMON single-day passes. No contracts, no commitments.
                </p>
              </div>

              <Link
                href="/gyms"
                className="px-6 py-3.5 rounded-2xl bg-[#00b4d8] hover:bg-[#0096c7] text-[#070a13] font-black text-xs sm:text-sm shadow-xl shadow-[#00b4d8]/20 transition-all shrink-0 cursor-pointer"
              >
                Find Gyms Near You
              </Link>
            </div>
          </div>
        </article>

        {/* 7. RELATED BLOGS SECTION */}
        {relatedBlogs && relatedBlogs.length > 0 && (
          <section className="mt-20 pt-12 border-t border-slate-900">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-black text-white tracking-tight">Related Articles</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Continue exploring fitness advice and guides in <strong className="text-slate-200">{blog.category}</strong>.
                </p>
              </div>

              <Link
                href={`/blog?category=${encodeURIComponent(blog.category)}`}
                className="text-xs font-bold text-[#00b4d8] hover:underline flex items-center space-x-1"
              >
                <span>View All in {blog.category}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBlogs.map((rel) => (
                <article
                  key={rel._id || rel.slug}
                  className="bg-[#090d18] border border-slate-800/90 hover:border-[#00b4d8]/40 rounded-2xl overflow-hidden flex flex-col group transition-all"
                >
                  <Link href={`/blog/${rel.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={rel.featuredImage || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-950/80 text-[#00b4d8] border border-[#00b4d8]/30">
                        {rel.category}
                      </span>
                    </div>
                  </Link>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="text-[10px] text-slate-500 font-medium">
                        {formatDate(rel.publishedAt)} • {rel.readingTimeMinutes || 4} min read
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-[#00b4d8] transition-colors line-clamp-2 leading-snug">
                        <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </div>

                    <Link
                      href={`/blog/${rel.slug}`}
                      className="text-xs font-bold text-[#00b4d8] flex items-center space-x-1 pt-2 border-t border-slate-800/60"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}


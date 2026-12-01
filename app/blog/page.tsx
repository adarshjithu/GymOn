import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Search,
  Clock,
  ArrowRight,
  BookOpen,
  Calendar,
  User,
  Filter,
  Flame,
} from "lucide-react";
import { getPublishedBlogs, getBlogCategories } from "@/app/api/server/blogApis";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fitness & Gym Blog | Workouts, Nutrition & Day Passes | GYMON",
  description:
    "Explore expert workout plans, pre/post-workout nutrition guides, gym reviews, and tips on day passes across India with the official GYMON Blog.",
  keywords: [
    "gym blog",
    "fitness tips India",
    "day pass gym workouts",
    "gym consistency",
    "workout nutrition",
    "GYMON",
  ],
  alternates: {
    canonical: "https://gymon.in/blog",
  },
  openGraph: {
    title: "Fitness & Gym Blog | Workouts, Nutrition & Day Passes | GYMON",
    description:
      "Expert gym workout plans, nutrition guides, and flexible fitness tips across India.",
    url: "https://gymon.in/blog",
    siteName: "GYMON",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "GYMON Fitness & Workout Blog",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fitness & Gym Blog | GYMON",
    description: "Expert workout plans, nutrition tips, and gym guides.",
    images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"],
  },
};

interface BlogPageProps {
  searchParams: Promise<{
    search?: string;
    category?: string;
    page?: string;
  }>;
}

export default async function BlogListingPage({ searchParams }: BlogPageProps) {
  const resolvedParams = await searchParams;
  const search = resolvedParams.search || "";
  const selectedCategory = resolvedParams.category || "All";
  const currentPage = Math.max(1, parseInt(resolvedParams.page || "1", 10) || 1);

  const [blogsData, allCategories] = await Promise.all([
    getPublishedBlogs({
      search,
      category: selectedCategory,
      page: currentPage,
      limit: 9,
    }),
    getBlogCategories(),
  ]);

  const blogs = blogsData.blogs || [];
  const { totalPages, total } = blogsData.pagination || { totalPages: 1, total: 0 };
  const categories = allCategories.length > 0 ? allCategories : ["All", "Fitness & Wellness", "Workout Plans", "Nutrition & Diet", "Gym Reviews"];

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Recently";
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen bg-[#070a13] text-white">
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-slate-900 bg-gradient-to-b from-[#090d16] via-[#080c15] to-[#070a13]">
        {/* Glow decorative background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#00b4d8]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/4 right-10 w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-semibold mb-5 shadow-inner">
            <Flame className="w-4 h-4 text-[#00b4d8]" />
            <span>GYMON Fitness Journal</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            Workout Smarter. Fuel Better. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00b4d8] to-teal-400">Live Stronger.</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Science-backed fitness routines, nutrition guides, gym comparisons, and habit frameworks to supercharge your training journey across India.
          </p>

          {/* Search Bar */}
          <form
            action="/blog"
            method="GET"
            className="mt-8 max-w-xl mx-auto flex items-center bg-slate-900/90 border border-slate-800 rounded-2xl p-1.5 shadow-2xl focus-within:border-[#00b4d8] transition-colors"
          >
            <div className="pl-3 text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              name="search"
              defaultValue={search}
              placeholder="Search articles by topic, workout, or nutrition..."
              className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-slate-500 outline-none"
            />
            {selectedCategory !== "All" && (
              <input type="hidden" name="category" value={selectedCategory} />
            )}
            <button
              type="submit"
              className="bg-[#00b4d8] hover:bg-[#0096c7] text-[#070a13] font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* 2. CATEGORY PILLS FILTER BAR */}
      <section className="bg-[#080c16] border-b border-slate-800/80 sticky top-20 z-30 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 overflow-x-auto scrollbar-none">
          <div className="flex items-center space-x-2 shrink-0">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Categories:</span>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat || (cat === "All" && !selectedCategory);
              const url = cat === "All" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}${search ? `&search=${encodeURIComponent(search)}` : ""}`;

              return (
                <Link
                  key={cat}
                  href={url}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    isSelected
                      ? "bg-[#00b4d8] text-[#070a13] font-bold shadow-md shadow-[#00b4d8]/20"
                      : "bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800/80"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAIN BLOG ARTICLES GRID */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Results summary & Active filter indicators */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="text-xs text-slate-400 font-medium">
            Showing <strong className="text-white font-bold">{blogs.length}</strong> of{" "}
            <strong className="text-white font-bold">{total}</strong> published articles
            {selectedCategory !== "All" && (
              <span> in <strong className="text-[#00b4d8]">&quot;{selectedCategory}&quot;</strong></span>
            )}
            {search && (
              <span> matching <strong className="text-[#00b4d8]">&quot;{search}&quot;</strong></span>
            )}
          </div>

          {(search || selectedCategory !== "All") && (
            <Link
              href="/blog"
              className="text-xs font-bold text-slate-400 hover:text-[#00b4d8] underline transition-colors"
            >
              Clear all filters
            </Link>
          )}
        </div>

        {/* Empty State */}
        {blogs.length === 0 ? (
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-12 text-center max-w-xl mx-auto my-8 space-y-4">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No Articles Found</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              We couldn&apos;t find any published blog articles matching your current filter. Try searching for a different keyword or explore all categories.
            </p>
            <Link
              href="/blog"
              className="inline-block mt-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#00b4d8] text-[#070a13] hover:bg-[#0096c7] transition-colors"
            >
              View All Articles
            </Link>
          </div>
        ) : (
          /* Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => {
              const detailUrl = `/blog/${blog.slug}`;

              return (
                <article
                  key={blog._id || blog.slug}
                  className="group bg-[#090d18] border border-slate-800/90 hover:border-[#00b4d8]/50 rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-[#00b4d8]/10 hover:-translate-y-1"
                >
                  {/* Card Thumbnail */}
                  <Link href={detailUrl} className="block relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={blog.featuredImage || "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"}
                      alt={blog.featuredImageAlt || blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Category pill on image */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-950/80 text-[#00b4d8] border border-[#00b4d8]/30 backdrop-blur-md">
                        {blog.category}
                      </span>
                    </div>
                  </Link>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      {/* Meta stats */}
                      <div className="flex items-center space-x-3 text-[11px] text-slate-400 font-medium">
                        <span className="flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          <span>{formatDate(blog.publishedAt)}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                          <span>{blog.readingTimeMinutes || 4} min read</span>
                        </span>
                      </div>

                      {/* Title */}
                      <h2 className="text-lg font-bold text-white group-hover:text-[#00b4d8] transition-colors leading-snug line-clamp-2">
                        <Link href={detailUrl}>{blog.title}</Link>
                      </h2>

                      {/* Excerpt */}
                      <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Author & Read More Link */}
                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 text-[10px] font-bold">
                          {blog.author ? blog.author.charAt(0) : "G"}
                        </div>
                        <span className="text-xs text-slate-300 font-medium truncate max-w-[130px]">
                          {blog.author || "GYMON Editorial"}
                        </span>
                      </div>

                      <Link
                        href={detailUrl}
                        className="inline-flex items-center space-x-1 text-xs font-bold text-[#00b4d8] group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 4. PAGINATION */}
        {totalPages > 1 && (
          <div className="mt-14 pt-8 border-t border-slate-900 flex items-center justify-center space-x-2">
            {currentPage > 1 && (
              <Link
                href={`/blog?page=${currentPage - 1}${selectedCategory !== "All" ? `&category=${encodeURIComponent(selectedCategory)}` : ""}${search ? `&search=${encodeURIComponent(search)}` : ""}`}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Previous
              </Link>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const isCurrent = p === currentPage;
              const pageUrl = `/blog?page=${p}${selectedCategory !== "All" ? `&category=${encodeURIComponent(selectedCategory)}` : ""}${search ? `&search=${encodeURIComponent(search)}` : ""}`;

              return (
                <Link
                  key={p}
                  href={pageUrl}
                  className={`w-9 h-9 rounded-xl text-xs font-bold flex items-center justify-center transition-colors ${
                    isCurrent
                      ? "bg-[#00b4d8] text-[#070a13] shadow-md shadow-[#00b4d8]/20"
                      : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  {p}
                </Link>
              );
            })}

            {currentPage < totalPages && (
              <Link
                href={`/blog?page=${currentPage + 1}${selectedCategory !== "All" ? `&category=${encodeURIComponent(selectedCategory)}` : ""}${search ? `&search=${encodeURIComponent(search)}` : ""}`}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              >
                Next
              </Link>
            )}
          </div>
        )}
      </main>
    </div>
  );
}


import { apiServer } from ".";

export interface PublicBlogSEO {
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export interface PublicBlog {
  _id: string;
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  featuredImageAlt?: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTimeMinutes?: number;
  views?: number;
  seo?: PublicBlogSEO;
  createdAt?: string;
}

export interface PublicBlogsResponse {
  blogs: PublicBlog[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  categories: string[];
}

// High-quality fallback articles for instant server-side rendering
const FALLBACK_PUBLIC_BLOGS: PublicBlog[] = [
  {
    _id: "blog-001",
    id: "blog-001",
    title: "10 Proven Tips to Build Consistent Gym Habits in 2026",
    slug: "10-proven-tips-build-consistent-gym-habits-2026",
    excerpt:
      "Struggling to stay regular at the gym? Discover research-backed strategies to turn daily workouts into an effortless lifetime routine.",
    content: `
      <h2>The Science of Gym Consistency</h2>
      <p>Building a consistent fitness habit is rarely about motivation; it is about building frictionless systems. When you rely solely on willpower, you are vulnerable to stress, fatigue, and schedule disruptions.</p>
      
      <h3>1. Start with the Minimum Viable Workout</h3>
      <p>Instead of aiming for 90-minute exhaustive sessions 6 days a week, commit to <strong>30 minutes of intentional movement 3 to 4 times a week</strong>. Consistency compounds faster than intensity.</p>
      
      <h3>2. Prepare the Night Before</h3>
      <p>Lay out your gym clothes, water bottle, and gym bag by the door. Eliminating minor decisions in the morning reduces cognitive friction by up to 40%.</p>
      
      <blockquote>"You do not rise to the level of your goals. You fall to the level of your systems." — James Clear</blockquote>
      
      <h3>3. Leverage Flexible Day Passes</h3>
      <p>Routine monotony is a top reason people quit gyms. Using on-demand day passes like <strong>GYMON</strong> lets you explore varied gym environments, keeping your motivation high whether you are traveling or working out near your office.</p>
      
      <h3>Key Takeaways</h3>
      <ul>
        <li>Track your consistency, not just your personal records.</li>
        <li>Prioritize sleep and recovery to avoid burnout.</li>
        <li>Find a workout partner or fitness community to keep you accountable.</li>
      </ul>
    `,
    featuredImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    featuredImageAlt: "Man lifting barbell with focus in modern gym",
    category: "Workout Plans",
    author: "Rahul Verma",
    publishedAt: "2026-11-12T10:00:00.000Z",
    readingTimeMinutes: 4,
    views: 420,
    seo: {
      metaTitle: "10 Proven Tips to Build Consistent Gym Habits | GYMON Blog",
      metaDescription:
        "Learn how to build lasting workout habits in 2026 with 10 actionable, research-backed fitness strategies from GYMON fitness experts.",
      focusKeyword: "consistent gym habits",
      canonicalUrl: "https://gymon.in/blog/10-proven-tips-build-consistent-gym-habits-2026",
      ogTitle: "10 Proven Tips to Build Consistent Gym Habits in 2026",
      ogDescription: "Discover how to turn workouts into an effortless routine with GYMON.",
      ogImage:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    },
    createdAt: "2026-11-10T09:00:00.000Z",
  },
  {
    _id: "blog-002",
    id: "blog-002",
    title: "Day Pass vs Monthly Membership: Which Saves You More Money?",
    slug: "day-pass-vs-monthly-membership-which-saves-money",
    excerpt:
      "A complete financial and lifestyle breakdown comparing gym day passes versus annual contracts for busy professionals.",
    content: `
      <h2>The True Cost of Unused Gym Memberships</h2>
      <p>Studies show that over <strong>67% of gym memberships go completely unused</strong> after the first 90 days. For frequent travelers and professionals with unpredictable schedules, locking into a fixed monthly or annual subscription often leads to wasted money.</p>
      
      <h3>When Day Passes Make the Most Financial Sense</h3>
      <p>If you visit the gym 1 to 3 times per week, or travel frequently between cities, single-entry day passes offer substantial cost savings without commitments.</p>
      
      <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%; margin: 16px 0;">
        <thead>
          <tr style="background-color: #f1f5f9;">
            <th>Feature</th>
            <th>Annual / Monthly Contract</th>
            <th>GYMON Flexible Day Pass</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Upfront Cost</strong></td>
            <td>₹12,000 – ₹25,000+</td>
            <td>Pay-per-visit (₹100 – ₹300)</td>
          </tr>
          <tr>
            <td><strong>Commitment</strong></td>
            <td>6 to 12 months lock-in</td>
            <td>Zero commitment</td>
          </tr>
          <tr>
            <td><strong>Location Flexibility</strong></td>
            <td>1 fixed branch</td>
            <td>Any partner gym across India</td>
          </tr>
        </tbody>
      </table>
      
      <h3>Summary</h3>
      <p>Pay only for the workouts you actually do. If you workout occasionally or love exploring premium facilities without contracts, day passes are the smartest financial choice.</p>
    `,
    featuredImage:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    featuredImageAlt: "Fitness weights and smartphone on gym bench",
    category: "Fitness & Wellness",
    author: "Pooja Sharma",
    publishedAt: "2026-11-08T14:30:00.000Z",
    readingTimeMinutes: 5,
    views: 890,
    seo: {
      metaTitle: "Day Pass vs Monthly Membership Comparison | GYMON Guide",
      metaDescription:
        "Compare gym day passes versus monthly subscriptions to find out which option saves you more money based on your workout frequency.",
      focusKeyword: "gym day pass vs membership",
      canonicalUrl: "https://gymon.in/blog/day-pass-vs-monthly-membership-which-saves-money",
      ogTitle: "Day Pass vs Monthly Membership: Which Saves You More?",
      ogDescription: "Calculate the real financial difference between gym subscriptions and flexible passes.",
      ogImage:
        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    },
    createdAt: "2026-11-05T11:00:00.000Z",
  },
  {
    _id: "blog-003",
    id: "blog-003",
    title: "Essential Pre and Post-Workout Nutrition for Maximum Energy",
    slug: "essential-pre-and-post-workout-nutrition-guide",
    excerpt:
      "Fuel your workouts properly and accelerate muscle recovery with simple, nutritious meals you can prepare in 5 minutes.",
    content: `
      <h2>Why Nutrient Timing Matters</h2>
      <p>What you eat before and after hitting the gym directly influences your training stamina, muscle protein synthesis, and recovery time.</p>
      
      <h3>Pre-Workout: 45–60 Minutes Before</h3>
      <p>Aim for easily digestible carbohydrates paired with a moderate amount of clean protein:</p>
      <ul>
        <li>A banana with a tablespoon of peanut butter</li>
        <li>Oatmeal with whey protein and a dash of cinnamon</li>
        <li>Whole grain toast with boiled eggs</li>
      </ul>
      
      <h3>Post-Workout: The Anabolic Window</h3>
      <p>Within 45 minutes after training, your muscles are primed to replenish depleted glycogen reserves and initiate muscle repair:</p>
      <ul>
        <li>Whey protein shake with coconut water</li>
        <li>Paneer or grilled chicken breast with steamed sweet potatoes</li>
        <li>Greek yogurt with fresh berries and chia seeds</li>
      </ul>
    `,
    featuredImage:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
    featuredImageAlt: "Fresh healthy food, fruits and healthy protein bowl",
    category: "Nutrition & Diet",
    author: "Dr. Ananya Nair",
    publishedAt: "2026-11-02T08:15:00.000Z",
    readingTimeMinutes: 4,
    views: 610,
    seo: {
      metaTitle: "Pre and Post Workout Nutrition Guide | GYMON Health",
      metaDescription:
        "Discover the best foods to eat before and after your workouts for optimal energy, fat loss, and muscle recovery.",
      focusKeyword: "pre and post workout nutrition",
      canonicalUrl: "https://gymon.in/blog/essential-pre-and-post-workout-nutrition-guide",
      ogTitle: "Essential Pre and Post-Workout Nutrition Guide",
      ogDescription: "Fuel your fitness goals with simple 5-minute pre and post-workout meal ideas.",
      ogImage:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80",
    },
    createdAt: "2026-10-30T10:00:00.000Z",
  },
];

/**
 * Fetch published blogs list for public listing
 */
export async function getPublishedBlogs(params?: {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}): Promise<PublicBlogsResponse> {
  const page = params?.page || 1;
  const limit = params?.limit || 9;
  const search = (params?.search || "").trim();
  const category = (params?.category || "").trim();

  try {
    const res = await apiServer.get("/blogs", {
      params: {
        page,
        limit,
        search: search || undefined,
        category: category && category !== "All" ? category : undefined,
      },
    });

    if (res?.data?.data) {
      return res.data.data;
    }
  } catch (error) {
    console.warn("Failed to fetch published blogs from API server, serving fallback:", error);
  }

  // Graceful offline fallback
  let list = [...FALLBACK_PUBLIC_BLOGS];
  if (category && category !== "All") {
    list = list.filter((b) => b.category === category);
  }
  if (search) {
    const s = search.toLowerCase();
    list = list.filter(
      (b) =>
        b.title.toLowerCase().includes(s) ||
        b.excerpt.toLowerCase().includes(s) ||
        b.author.toLowerCase().includes(s)
    );
  }

  const total = list.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const start = (page - 1) * limit;
  const pageItems = list.slice(start, start + limit);
  const categories = ["All", ...Array.from(new Set(FALLBACK_PUBLIC_BLOGS.map((b) => b.category)))];

  return {
    blogs: pageItems,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
    categories,
  };
}

/**
 * Fetch single published blog by slug + related blogs
 */
export async function getPublishedBlogBySlug(
  slug: string
): Promise<{ blog: PublicBlog | null; relatedBlogs: PublicBlog[] }> {
  if (!slug) return { blog: null, relatedBlogs: [] };
  const cleanSlug = decodeURIComponent(slug).toLowerCase().trim();

  try {
    const res = await apiServer.get(`/blogs/${encodeURIComponent(cleanSlug)}`);
    if (res?.data?.data?.blog) {
      return {
        blog: res.data.data.blog,
        relatedBlogs: res.data.data.relatedBlogs || [],
      };
    }
  } catch (error) {
    console.warn(`Failed to fetch blog for slug ${cleanSlug} from server, checking fallback:`, error);
  }

  const found = FALLBACK_PUBLIC_BLOGS.find((b) => b.slug === cleanSlug);
  if (found) {
    const related = FALLBACK_PUBLIC_BLOGS.filter((b) => b.slug !== cleanSlug).slice(0, 3);
    return { blog: found, relatedBlogs: related };
  }

  return { blog: null, relatedBlogs: [] };
}

/**
 * Fetch all available categories
 */
export async function getBlogCategories(): Promise<string[]> {
  try {
    const res = await apiServer.get("/blogs/categories");
    if (res?.data?.data && Array.isArray(res.data.data)) {
      return res.data.data;
    }
  } catch {
    // fallback
  }

  return ["All", "Fitness & Wellness", "Workout Plans", "Nutrition & Diet", "Gym Reviews"];
}


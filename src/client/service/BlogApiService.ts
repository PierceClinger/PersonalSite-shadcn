import axios from "axios"

export interface BlogPostSummary {
    id: string
    title: string
    slug: string
    excerpt: string
    coverImageUrl?: string
    publishedAt: string
}

export interface BlogPost extends BlogPostSummary {
    contentHtml: string
}

// blog-manager's public, unauthenticated endpoints — see apps/blog-manager/src/server/routes/public.ts
// in platform-staging. Falls back to its local dev port when VITE_BLOG_MANAGER_URL isn't set,
// same pattern the platform's own portal app uses for every other app's URL.
const BLOG_MANAGER_URL = import.meta.env.VITE_BLOG_MANAGER_URL ?? "http://localhost:8094"

// coverImageUrl comes back as a path relative to blog-manager itself (e.g. "/uploads/x.jpg") —
// correct for blog-manager's own admin UI, but PersonalSite is a different origin, so it has
// to be resolved against BLOG_MANAGER_URL or the browser requests it from pierceclinger.com.
function resolveCoverImage<T extends { coverImageUrl?: string }>(post: T): T {
    if (!post.coverImageUrl || /^https?:\/\//.test(post.coverImageUrl)) {
        return post
    }
    return { ...post, coverImageUrl: `${BLOG_MANAGER_URL}${post.coverImageUrl}` }
}

export class BlogApiService {
    static async listPosts(): Promise<BlogPostSummary[]> {
        const response = await axios.get<BlogPostSummary[]>(`${BLOG_MANAGER_URL}/api/public/posts`)
        return response.data.map(resolveCoverImage)
    }

    static async getPost(slug: string): Promise<BlogPost> {
        const response = await axios.get<BlogPost>(`${BLOG_MANAGER_URL}/api/public/posts/${slug}`)
        return resolveCoverImage(response.data)
    }
}

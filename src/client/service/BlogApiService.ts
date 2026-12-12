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

export class BlogApiService {
    static async listPosts(): Promise<BlogPostSummary[]> {
        const response = await axios.get<BlogPostSummary[]>(`${BLOG_MANAGER_URL}/api/public/posts`)
        return response.data
    }

    static async getPost(slug: string): Promise<BlogPost> {
        const response = await axios.get<BlogPost>(`${BLOG_MANAGER_URL}/api/public/posts/${slug}`)
        return response.data
    }
}

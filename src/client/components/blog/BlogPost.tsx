import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import DOMPurify from "dompurify"
import { BlogApiService, type BlogPost as BlogPostType } from "../../service/BlogApiService"

function BlogPost() {
    const { slug } = useParams<{ slug: string }>()
    const [post, setPost] = useState<BlogPostType | null>(null)
    const [loading, setLoading] = useState(true)
    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        if (!slug) return
        setLoading(true)
        setNotFound(false)
        BlogApiService.getPost(slug)
            .then(setPost)
            .catch(() => setNotFound(true))
            .finally(() => setLoading(false))
    }, [slug])

    if (loading) {
        return <p className="text-muted-foreground mx-auto w-full max-w-2xl px-5 py-10 text-sm">Loading...</p>
    }

    if (notFound || !post) {
        return (
            <div className="mx-auto w-full max-w-2xl px-5 py-10">
                <p className="text-sm">Post not found.</p>
                <Link to="/blog" className="text-sm underline">
                    Back to blog
                </Link>
            </div>
        )
    }

    // blog-manager's editor is admin-only, but the HTML it produces still gets sanitized
    // before landing in dangerouslySetInnerHTML — rendering raw HTML in a browser is never
    // safe to skip this step for, regardless of how trusted the source is assumed to be.
    const safeHtml = DOMPurify.sanitize(post.contentHtml)

    return (
        <article className="mx-auto w-full max-w-2xl px-5 py-10">
            <Link to="/blog" className="text-muted-foreground text-sm hover:underline">
                ← Back to blog
            </Link>

            <h1 className="mt-4 scroll-m-20 text-4xl font-bold tracking-tight">{post.title}</h1>
            <p className="text-muted-foreground mt-2 text-sm">
                {new Date(post.publishedAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                })}
            </p>

            {post.coverImageUrl && (
                <img src={post.coverImageUrl} alt="" className="mt-6 w-full rounded-lg object-cover" />
            )}

            <div
                className="blog-content mt-8 text-base leading-relaxed"
                dangerouslySetInnerHTML={{ __html: safeHtml }}
            />
        </article>
    )
}

export default BlogPost

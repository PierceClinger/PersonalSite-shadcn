import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Card } from "../ui/card"
import { BlogApiService, type BlogPostSummary } from "../../service/BlogApiService"

function BlogList() {
    const [posts, setPosts] = useState<BlogPostSummary[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        BlogApiService.listPosts()
            .then(setPosts)
            .catch(() => setError(true))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="mx-auto w-full max-w-3xl px-5 py-10">
            <h1 className="scroll-m-20 text-4xl font-bold tracking-tight">Blog</h1>

            {loading && <p className="text-muted-foreground mt-6 text-sm">Loading posts...</p>}
            {error && <p className="text-destructive mt-6 text-sm">Couldn't load posts right now.</p>}
            {!loading && !error && posts.length === 0 && (
                <p className="text-muted-foreground mt-6 text-sm">No posts published yet — check back soon.</p>
            )}

            <div className="mt-8 flex flex-col gap-4">
                {posts.map((post) => (
                    <Link key={post.id} to={`/blog/${post.slug}`}>
                        <Card className="flex-row gap-4 p-4 transition-colors hover:bg-accent">
                            {post.coverImageUrl && (
                                <img
                                    src={post.coverImageUrl}
                                    alt=""
                                    className="h-20 w-28 shrink-0 rounded-lg object-cover"
                                />
                            )}
                            <div className="flex min-w-0 flex-col justify-center">
                                <h2 className="truncate text-lg font-semibold">{post.title}</h2>
                                <p className="text-muted-foreground mt-1 line-clamp-2 text-sm">{post.excerpt}</p>
                                <p className="text-muted-foreground mt-2 text-xs">
                                    {new Date(post.publishedAt).toLocaleDateString(undefined, {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </p>
                            </div>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default BlogList

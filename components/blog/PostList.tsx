import PostCard from "@/components/blog/PostCard";
import type { PostMeta } from "@/lib/blog";

export default function PostList({
  posts,
  emptyMessage = "Todavía no hay artículos publicados.",
}: {
  posts: PostMeta[];
  emptyMessage?: string;
}) {
  if (posts.length === 0) {
    return (
      <p className="rounded border border-dashed border-gray-300 bg-white p-8 text-center text-sm text-gray-500">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}

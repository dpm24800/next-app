// app/posts/[id]/page.js
import Link from "next/link";

// 🆕 This function runs BEFORE the page renders
// It dynamically generates metadata for each post
export async function generateMetadata({ params }) {
  const { id } = await params;
  
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await response.json();

  return {
    title: post.title, // This replaces the %s in the template
    description: post.body.substring(0, 155) + "...", // Truncated for SEO
  };
}

export default async function PostPage({ params }) {
  const { id } = await params;

  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await response.json();

  return (
    <main className="max-w-3xl mx-auto p-8">
      <Link
        href="/posts"
        className="text-blue-600 hover:text-blue-800 inline-block mb-4"
      >
        ← Back to all posts
      </Link>

      <h1 className="text-4xl font-bold capitalize mb-6">{post.title}</h1>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 leading-relaxed">
        <p className="text-gray-700">{post.body}</p>
      </div>

      <p className="mt-4 text-sm text-gray-500">
        Post ID: {post.id} | User ID: {post.userId}
      </p>
    </main>
  );
}
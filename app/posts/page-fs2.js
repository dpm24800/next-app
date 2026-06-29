// app/posts/page.js
import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import SearchForm from "./SearchForm-fs1";

export const metadata = {
  title: "All Posts",
  description: "Read the latest blog posts",
};

// Helper to calculate total pages
function getTotalPages(totalPosts, postsPerPage) {
  return Math.ceil(totalPosts / postsPerPage);
}

export default async function PostsPage({searchParams}) {
  const { search = "", page = "1" } = await searchParams;
  const currentPage = Number(page);
  const postsPerPage = 5; // Show 5 posts per page

  // 🐌 FAKE DELAY: Wait 2 seconds before connecting to the DB
  // await new Promise((resolve) => setTimeout(resolve, 2000));

  // 1. Connect to DB
  await dbConnect();

  // 2. Fetch posts, sorted by newest first
  // We use .lean() to get plain JavaScript objects instead of heavy Mongoose documents
  const posts = await Post.find({}).sort({ createdAt: -1 }).lean();

  // 3. Convert MongoDB _id (Object) to a string so Next.js can serialize it to JSON
  const serializedPosts = posts.map((p) => ({
    ...p,
    _id: p._id.toString(),
    id: p._id.toString(), // We use 'id' to match our dynamic route /posts/[id]
  }));

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Latest Posts 📝</h1>
      <p className="text-gray-600 mb-6">Real data straight from MongoDB!</p>

      {serializedPosts.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center text-gray-500">
          <p className="text-xl mb-2">No posts yet! 🦗</p>
          <Link href="/posts/new" className="text-blue-600 font-bold hover:underline">
            Be the first to write one →
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {serializedPosts.map((post) => (
            <li key={post._id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
              <Link href={`/posts/${post.id}`} className="text-xl font-bold text-blue-600 hover:text-blue-800">
                {post.title}
              </Link>
              <p className="mt-2 text-gray-500">{post.body.substring(0, 100)}...</p>
              <p className="mt-2 text-xs text-gray-400">By {post.author}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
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

export default async function PostsPage({ searchParams }) {
  const { search = "", page = "1" } = await searchParams;
  const currentPage = Number(page);
  const postsPerPage = 5; // Show 5 posts per page

  await dbConnect();

  // Build the query
  const query = search
    ? { title: { $regex: search, $options: "i" } } // Case-insensitive search
    : {};

  // Get total count for pagination
  const totalPosts = await Post.countDocuments(query);
  const totalPages = getTotalPages(totalPosts, postsPerPage);

  // Fetch posts with pagination
  const posts = await Post.find(query)
    .sort({ createdAt: -1 })
    .skip((currentPage - 1) * postsPerPage)
    .limit(postsPerPage)
    .lean();

  // Convert _id to string
  const serializedPosts = posts.map((p) => ({
    ...p,
    _id: p._id.toString(),
    id: p._id.toString(),
  }));

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Latest Posts 📝</h1>
      
      {/* Search Form */}
      <div className="mb-6">
        <SearchForm initialSearch={search} />
      </div>

      {/* Show search results info */}
      {search && (
        <p className="text-gray-400 mb-4">
          Found {totalPosts} post{totalPosts !== 1 ? "s" : ""} for "{search}"
        </p>
      )}

      {serializedPosts.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center">
          <p className="text-xl mb-2 text-gray-500">
            {search ? "No posts found matching your search. 🦗" : "No posts yet! 🦗"}
          </p>
          {search && (
            <Link href="/posts" className="text-blue-600 font-bold hover:underline">
              Clear search
            </Link>
          )}
          {!search && (
            <Link href="/posts/new" className="text-blue-600 font-bold hover:underline">
              Be the first to write one →
            </Link>
          )}
        </div>
      ) : (
        <>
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

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-8 flex justify-center items-center gap-4">
              {/* Previous Button */}
              <Link
                href={`/posts?search=${search}&page=${currentPage - 1}`}
                className={`px-4 py-2 rounded-lg font-bold transition ${
                  currentPage === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                ← Previous
              </Link>

              {/* Page Numbers */}
              <div className="flex gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <Link
                    key={pageNum}
                    href={`/posts?search=${search}&page=${pageNum}`}
                    className={`px-4 py-2 rounded-lg font-bold transition ${
                      currentPage === pageNum
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {pageNum}
                  </Link>
                ))}
              </div>

              {/* Next Button */}
              <Link
                href={`/posts?search=${search}&page=${currentPage + 1}`}
                className={`px-4 py-2 rounded-lg font-bold transition ${
                  currentPage === totalPages
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Next →
              </Link>
            </div>
          )}
        </>
      )}
    </main>
  );
}
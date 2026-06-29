// app/posts/page.js
import Link from "next/link";
import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import SearchForm from "./SearchForm"; // Make sure this file exists!

export const metadata = {
  title: "All Posts",
  description: "Read the latest blog posts",
};

// Helper to calculate total pages
function getTotalPages(totalPosts, postsPerPage) {
  return Math.ceil(totalPosts / postsPerPage);
}

export default async function PostsPage({ searchParams }) {
  // In Next.js 15+, searchParams is a Promise, so we must await it
  const { search = "", page = "1" } = await searchParams;
  const currentPage = Number(page);
  const postsPerPage = 5; // Show 5 posts per page

  await dbConnect();

  // Build the MongoDB query (Case-insensitive regex search on title)
  const query = search
    ? { title: { $regex: search, $options: "i" } } 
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

  // Convert MongoDB _id (Object) to a string so Next.js can serialize it to JSON
  const serializedPosts = posts.map((p) => ({
    ...p,
    _id: p._id.toString(),
    id: p._id.toString(),
  }));

  return (
    <main className="max-w-3xl mx-auto p-8">
      {/* 🌟 Enhanced Page Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-300 mb-2 flex items-center gap-3">
          Latest Posts
          <span className="text-2xl">📝</span>
        </h1>
        <p className="text-gray-600">
          Explore our collection of articles and tutorials
        </p>
      </header>

      {/* 🔍 Search Form */}
      <div className="mb-6">
        <SearchForm initialSearch={search} />
      </div>

      {/* Search Results Info */}
      {search && (
        <p className="text-gray-600 mb-4 text-sm">
          Found <span className="font-bold">{totalPosts}</span> post{totalPosts !== 1 ? "s" : ""} for "<span className="font-bold">{search}</span>"
        </p>
      )}

      {/* 🦗 Empty State */}
      {serializedPosts.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-200 text-center">
          <p className="text-2xl mb-4 text-gray-500">
            {search ? "No posts found matching your search. 🦗" : "No posts yet! 🦗"}
          </p>
          {search ? (
            <Link href="/posts" className="text-blue-600 font-bold hover:underline">
              Clear search
            </Link>
          ) : (
            <Link href="/posts/new" className="text-blue-600 font-bold hover:underline">
              Be the first to write one →
            </Link>
          )}
        </div>
      ) : (
        <>
          {/* 📝 Enhanced Post Cards */}
          <ul className="space-y-4">
            {serializedPosts.map((post) => (
              <li 
                key={post._id} 
                className="group bg-white p-6 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300"
              >
                <Link href={`/posts/${post.id}`} className="block">
                  <h2 className="text-2xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors mb-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-3">
                    {post.body.substring(0, 150)}...
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>By {post.author}</span>
                    </div>
                    <div className="text-blue-600 font-semibold text-sm group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Read more
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* 📄 Enhanced Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 pt-8 border-t border-gray-200">
              {/* Pagination Info */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-500">
                  Showing <span className="font-semibold text-gray-400">{(currentPage - 1) * postsPerPage + 1}</span> to{" "}
                  <span className="font-semibold text-gray-400">
                    {Math.min(currentPage * postsPerPage, totalPosts)}
                  </span>{" "}
                  of <span className="font-semibold text-gray-400">{totalPosts}</span> posts
                </p>
                
                <div className="text-sm text-gray-500">
                  Page <span className="font-semibold text-gray-400">{currentPage}</span> of{" "}
                  <span className="font-semibold text-gray-400">{totalPages}</span>
                </div>
              </div>

              {/* Pagination Controls */}
              <div className="flex items-center justify-center gap-2 flex-wrap">
                {/* Previous Button */}
                <Link
                  href={`/posts?search=${search}&page=${currentPage - 1}`}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all ${
                    currentPage === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 shadow-sm"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </Link>

                {/* Page Numbers */}
                <div className="flex gap-2 flex-wrap justify-center">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <Link
                      key={pageNum}
                      href={`/posts?search=${search}&page=${pageNum}`}
                      className={`min-w-10 px-3 py-2.5 rounded-lg font-semibold text-center transition-all ${
                        currentPage === pageNum
                          ? "bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-md"
                          : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 shadow-sm"
                      }`}
                    >
                      {pageNum}
                    </Link>
                  ))}
                </div>

                {/* Next Button */}
                <Link
                  href={`/posts?search=${search}&page=${currentPage + 1}`}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-all ${
                    currentPage === totalPages
                      ? "bg-gray-100 text-gray-500 cursor-not-allowed pointer-events-none"
                      : "bg-white text-gray-500 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 shadow-sm"
                  }`}
                >
                  Next
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}
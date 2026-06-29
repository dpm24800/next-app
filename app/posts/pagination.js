// {totalPages > 1 && (
            // <div className="mt-8 flex justify-center items-center gap-4">
            //   {/* Previous Button */}
            //   <Link
            //     href={`/posts?search=${search}&page=${currentPage - 1}`}
            //     className={`px-4 py-2 rounded-lg font-bold transition ${
            //       currentPage === 1
            //         ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            //         : "bg-blue-600 text-white hover:bg-blue-700"
            //     }`}
            //   >
            //     ← Previous
            //   </Link>

            //   {/* Page Numbers */}
            //   <div className="flex gap-2">
            //     {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            //       <Link
            //         key={pageNum}
            //         href={`/posts?search=${search}&page=${pageNum}`}
            //         className={`px-4 py-2 rounded-lg font-bold transition ${
            //           currentPage === pageNum
            //             ? "bg-blue-600 text-white"
            //             : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            //         }`}
            //       >
            //         {pageNum}
            //       </Link>
            //     ))}
            //   </div>

            //   {/* Next Button */}
            //   <Link
            //     href={`/posts?search=${search}&page=${currentPage + 1}`}
            //     className={`px-4 py-2 rounded-lg font-bold transition ${
            //       currentPage === totalPages
            //         ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            //         : "bg-blue-600 text-white hover:bg-blue-700"
            //     }`}
            //   >
            //     Next →
            //   </Link>
            // </div>
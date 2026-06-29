// app/posts/loading.js
export default function Loading() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      {/* Skeleton for the H1 Title */}
      <div className="h-8 w-48 bg-gray-200 rounded-md animate-pulse mb-2"></div>
      {/* Skeleton for the subtitle */}
      <div className="h-4 w-64 bg-gray-200 rounded-md animate-pulse mb-6"></div>

      {/* Skeleton for the list of posts */}
      <ul className="space-y-4">
        {/* We map over an array of 3 just to render 3 fake skeleton items */}
        {[1, 2, 3].map((i) => (
          <li key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            {/* Fake Title */}
            <div className="h-6 w-3/4 bg-gray-200 rounded-md animate-pulse mb-4"></div>
            {/* Fake Body lines */}
            <div className="h-4 w-full bg-gray-200 rounded-md animate-pulse mb-2"></div>
            <div className="h-4 w-5/6 bg-gray-200 rounded-md animate-pulse"></div>
          </li>
        ))}
      </ul>
    </main>
  );
}
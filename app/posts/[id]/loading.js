// app/posts/[id]/loading.js
export default function Loading() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      {/* Fake "Back to posts" link */}
      <div className="h-4 w-32 bg-gray-200 rounded-md animate-pulse mb-4"></div>
      
      {/* Fake Edit/Delete buttons */}
      <div className="flex gap-4 mb-6">
        <div className="h-10 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
        <div className="h-10 w-20 bg-gray-200 rounded-lg animate-pulse"></div>
      </div>

      {/* Fake Post Title */}
      <div className="h-10 w-3/4 bg-gray-200 rounded-md animate-pulse mb-2"></div>
      {/* Fake Author */}
      <div className="h-4 w-40 bg-gray-200 rounded-md animate-pulse mb-6"></div>

      {/* Fake Post Content Box */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-3">
        <div className="h-4 w-full bg-gray-200 rounded-md animate-pulse"></div>
        <div className="h-4 w-full bg-gray-200 rounded-md animate-pulse"></div>
        <div className="h-4 w-4/5 bg-gray-200 rounded-md animate-pulse"></div>
      </div>
    </main>
  );
}
// app/posts/new/page.js
"use client";

import { useActionState } from "react";
import { createPost } from "../../actions";

export default function NewPostPage() {
  const [state, formAction, isPending] = useActionState(createPost, null);

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Create a New Post ✍️</h1>
      <p className="text-gray-600 mb-6">
        Fill out the form below. The data will be sent directly to the server!
      </p>

      {/* Success/Error Message */}
      {state && (
        <div
          className={`p-4 mb-4 rounded-lg border ${
            state.success
              ? "bg-green-100 text-green-800 border-green-300"
              : "bg-red-100 text-red-800 border-red-300"
          }`}
        >
          {state.message}
        </div>
      )}

      {/* The Form */}
      <form action={formAction} className="space-y-4">
        <input
          name="author"
          placeholder="Author Name"
          required
          disabled={isPending}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />

        <input
          name="title"
          placeholder="Post Title"
          required
          disabled={isPending}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
        />

        <textarea
          name="body"
          placeholder="Write your post content here..."
          required
          rows={5}
          disabled={isPending}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed resize-y"
        />

        <button
          type="submit"
          disabled={isPending}
          className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-colors
                     ${
                       isPending
                         ? "bg-gray-400 cursor-not-allowed"
                         : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                     }`}
        >
          {isPending ? "Publishing... ⏳" : "Publish Post 🚀"}
        </button>
      </form>
    </main>
  );
}
// app/posts/[id]/edit/EditForm.js
"use client"; // Required for useActionState

import { useActionState } from "react";
import { updatePost } from "@/app/actions"; // Import the update action

export default function EditForm({ post }) {
  // Connect the form to the updatePost server action
  const [state, formAction, isPending] = useActionState(updatePost, null);

  return (
    <>
      {/* Show error message if validation fails */}
      {state && !state.success && (
        <div className="p-4 mb-4 rounded-lg bg-red-100 text-red-800 border border-red-300">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        {/* 🌟 CRITICAL: Pass the ID in a hidden input so the server knows WHICH post to update */}
        <input type="hidden" name="id" value={post._id} />

        <input 
          name="author" 
          defaultValue={post.author} // Pre-fill with existing data
          required 
          disabled={isPending} 
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
        />
        <input 
          name="title" 
          defaultValue={post.title} 
          required 
          disabled={isPending} 
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
        />
        <textarea 
          name="body" 
          defaultValue={post.body} 
          required 
          rows={5} 
          disabled={isPending} 
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 resize-y" 
        />
        
        <button 
          type="submit" 
          disabled={isPending} 
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 transition"
        >
          {isPending ? "Updating..." : "Update Post ✅"}
        </button>
      </form>
    </>
  );
}
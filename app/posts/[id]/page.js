// app/posts/[id]/page.js

import Link from "next/link";
import { notFound } from "next/navigation"; // 👈 Import Next.js's 404 function
import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import { deletePost } from "@/app/actions";

// 🆕 1. Update generateMetadata to use MongoDB
export async function generateMetadata({ params }) {
  const { id } = await params;
  
  await dbConnect();
  const post = await Post.findById(id).lean();
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.body ? post.body.substring(0, 155) + "..." : "",
  };
}

// 🆕 2. Update the main page component to use MongoDB
export default async function PostPage({ params }) {
  const { id } = await params;
  await dbConnect();
  
  let post;
  try {
    post = await Post.findById(id).lean();
  } catch (error) {
    // If the URL has an invalid ID format, Mongoose throws an error. 
    // We catch it and show a 404 page instead of crashing.
    notFound(); 
  }

  if (!post) notFound(); // If the post doesn't exist in the DB, show Next.js's built-in 404 page
  
  post._id = post._id.toString(); // Convert MongoDB _id to string so Next.js can serialize it to JSON

  return (
    <main className="max-w-3xl mx-auto p-8">
      <Link href="/posts" className="text-blue-600 hover:text-blue-800 inline-block mb-4" >
        ← Back to all posts
      </Link>

      {/* 🆕 EDIT & DELETE BUTTONS */}
      <div className="flex gap-4 mb-6">
        <Link href={`/posts/${post._id}/edit`} className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-bold transition" >
          Edit ✏️
        </Link>
        
        {/* Delete Form */}
        <form action={deletePost}>
          <input type="hidden" name="id" value={post._id} />
          <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-bold transition" > Delete 🗑️ </button>
        </form>
      </div>

      <h1 className="text-4xl font-bold mb-2">{post.title}</h1>
      <p className="text-sm text-gray-500 mb-6">By {post.author}</p>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 leading-relaxed">
        {/* Added whitespace-pre-wrap so your long paragraphs keep their line breaks! */}
        <p className="text-gray-700 whitespace-pre-wrap">{post.body}</p>
      </div>
    </main>
  );
}
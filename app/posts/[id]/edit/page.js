// app/posts/[id]/edit/page.js
import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import { notFound } from "next/navigation";
import EditForm from "./EditForm"; // Import the client component we will create next

export const metadata = {
  title: "Edit Post",
};

export default async function EditPostPage({ params }) {
  const { id } = await params;
  
  await dbConnect();
  const post = await Post.findById(id).lean();

  if (!post) notFound(); // Show 404 if post doesn't exist

  // Convert _id to string so it can be passed as a prop
  post._id = post._id.toString();

  return (
    <main className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Edit Post ✏️</h1>
      {/* Pass the fetched post data down to the Client Component */}
      <EditForm post={post} />
    </main>
  );
}
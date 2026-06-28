// app/actions.js
"use server";

import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import { revalidatePath } from "next/cache"; // 👈 Import this!

export async function createPost(prevState, formData) {
  const title = formData.get("title");
  const body = formData.get("body");
  const author = formData.get("author");

  // Validation
  if (!title || title.length < 3) {
    return { success: false, message: "Title must be at least 3 characters!" };
  }

  try {
    // 1. Connect to the database
    await dbConnect();

    // 2. Save to MongoDB
    await Post.create({ author, title, body });

    // 3. Tell Next.js to refresh the /posts page automatically!
    revalidatePath("/posts");

    return { success: true, message: `Post "${title}" by ${author} published successfully! 🎉` };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, message: "Failed to save post. Check server logs." };
  }
}
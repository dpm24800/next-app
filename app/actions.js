// app/actions.js
"use server"; // This tells Next.js: "These functions run ONLY on the server"

import dbConnect from "@/lib/mongodb";
import Post from "@/models/Post";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// 1. Create Post Action
export async function createPost(prevState, formData) {
  const author = formData.get("author");
  const title = formData.get("title");
  const body = formData.get("body");

  // Validation
  if (!title || title.length < 5) {
    return { success: false, message: "Title must be at least 5 characters!" };
  }

  try {
    await dbConnect(); // 1. Connect to the database
    await Post.create({ author, title, body }); // 2. Save to MongoDB
    revalidatePath("/posts"); // 3. Tell Next.js to refresh the /posts page automatically!
    return { success: true, message: `Post "${title}" by ${author} published successfully! 🎉` };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, message: "Failed to save post. Check server logs." };
  }
}

// 2. Update Post Action
// export async function updatePost(prevState, formData) {
//   const id = formData.get("id"); // We will pass this via a hidden input
//   const title = formData.get("title");
//   const body = formData.get("body");
//   const author = formData.get("author");

//   if (!title || title.length < 3) {
//     return { success: false, message: "Title must be at least 3 characters!" };
//   }

//   try {
//     await dbConnect();
//     // Update the existing document in MongoDB
//     await Post.findByIdAndUpdate(id, { author, title, body });
    
//     // Tell Next.js to refresh the cache for both the list and the specific post
//     revalidatePath("/posts");
//     revalidatePath(`/posts/${id}`);
    
//     // Redirect the user to the updated post page
//     redirect(`/posts/${id}`); 
//   } catch (error) {
//     console.error(error);
//     return { success: false, message: "Failed to update post." };
//   }
// }


// 🆕 1. UPDATE POST ACTION (FIXED)
export async function updatePost(prevState, formData) {
  const id = formData.get("id");
  const title = formData.get("title");
  const body = formData.get("body");
  const author = formData.get("author");

  if (!title || title.length < 3) {
    return { success: false, message: "Title must be at least 3 characters!" };
  }

  try {
    await dbConnect();
    // Update the existing document in MongoDB
    await Post.findByIdAndUpdate(id, { author, title, body });
    
    // Tell Next.js to refresh the cache
    revalidatePath("/posts");
    revalidatePath(`/posts/${id}`);
    
  } catch (error) {
    console.error(error);
    return { success: false, message: "Failed to update post." };
  }

  // 👇 MOVED OUTSIDE THE TRY/CATCH BLOCK 👇
  // Redirect the user to the updated post page
  redirect(`/posts/${id}`); 
}


// 3. Delete Post Action
export async function deletePost(formData) {
  const id = formData.get("id");
  
  try {
    await dbConnect();
    // Delete the document from MongoDB
    await Post.findByIdAndDelete(id);
    revalidatePath("/posts");
  } catch (error) {
    console.error("Delete error:", error);
  }
  
  // Redirect the user back to the main posts list
  redirect("/posts");
}
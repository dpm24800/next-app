// app/actions.js
"use server"; // This tells Next.js: "These functions run ONLY on the server"

export async function createPost(prevState, formData) {
  // formData is automatically passed by the <form> element
  // Extract (all three) fields from the form
  const title = formData.get("title");
  const body = formData.get("body");
  const author = formData.get("author"); // NEW: Get the author

  // Simulate validation
  if (!title || title.length < 3) {
    return { success: false, message: "Title must be at least 3 characters!" };
  }

  // In a real app, you would save this to a database here
  // For now, we'll just log it to the server console
  console.log("✅ New Post Created on Server:");
  console.log("Author:", author); // NEW: Log the author
  console.log("Title:", title);
  console.log("Body:", body);

  // Simulate a database write delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Return success message
  // return { success: true, message: "Post created successfully!" };
  return { success: true, message: `Post "${title}" by ${author} published successfully! 🎉` };
}
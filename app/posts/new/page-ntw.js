// app/posts/new/page.js
"use client"; // Required to use hooks like useActionState

import { useActionState } from "react";
import { createPost } from "../../actions-fs";

export default function NewPostPage() {
  // useActionState returns: [state, formAction, isPending]
  const [state, formAction, isPending] = useActionState(createPost, null);

  return (
    <main style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Create a New Post ✍️</h1>
      <p>Fill out the form below. The data will be sent directly to the server!</p>

      {/* Show success/error message */}
      {state && (
            <div
            style={{
                padding: "1rem",
                marginTop: "1rem",
                borderRadius: "6px",
                backgroundColor: state.success ? "#d4edda" : "#f8d7da",
                color: state.success ? "#155724" : "#721c24",
                border: `1px solid ${state.success ? "#c3e6cb" : "#f5c6cb"}`,
            }}
            >
            {state.message}
            </div>
        )}

      {/* The form now uses formAction from useActionState */}  
      <form
        // action={async (formData) => {
        //   "use server";
        //   const result = await createPost(formData);
        //   console.log(result.message);
        // }}
        action={formAction}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "1.5rem",
        }}
      >
        {/* NEW: Author input field */}
        <input
          name="author"
          placeholder="Author Name"
          required
          disabled={isPending}
          style={{
            padding: "0.75rem",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />

        <input
          name="title"
          placeholder="Post Title"
          required
          disabled={isPending}
          style={{
            padding: "0.75rem",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "6px",
          }}
        />

        <textarea
          name="body"
          placeholder="Write your post content here..."
          required
          rows={5}
          disabled={isPending}
          style={{
            padding: "0.75rem",
            fontSize: "1rem",
            border: "1px solid #ccc",
            borderRadius: "6px",
            resize: "vertical",
          }}
        />

        <button
          type="submit"
          disabled={isPending}
          style={{
            padding: "0.75rem",
            fontSize: "1rem",
            backgroundColor: isPending ? "#999" : "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: isPending? "not-allowed" : "pointer",
            fontWeight: "bold",
          }}
        >
          {isPending ? "Publishing... ⏳" : "Publish Post 🚀"}
        </button>
      </form>
    </main>
  );
}
// app/posts/new/page.js
import { createPost } from "../../actions-fs";

export default function NewPostPage() {
  return (
    <main style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Create a New Post ✍️</h1>
      <p>Fill out the form below. The data will be sent directly to the server!</p>

      {/* The "action" attribute points directly to our Server Action! */}
      <form
        action={async (formData) => {
          "use server"; // This inline function is also a Server Action
          const result = await createPost(formData);
          console.log(result.message);
        }}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "1.5rem",
        }}
      >
        <input
          name="title"
          placeholder="Post Title"
          required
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
          style={{
            padding: "0.75rem",
            fontSize: "1rem",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Publish Post 🚀
        </button>
      </form>
    </main>
  );
}
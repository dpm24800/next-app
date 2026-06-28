// app/posts/new/layout.js
export const metadata = {
  title: "Create New Post", // Will become "Create New Post | My Next.js Blog"
  description: "Write and publish a new blog post",
};

export default function NewPostLayout({ children }) {
  return <>{children}</>;
}
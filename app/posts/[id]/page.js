// app/posts/[id]/page.js
import Link from 'next/link';

// Notice we are passing { params } into the function!
// Note: In Next.js 15+, params is a Promise, so we must use "await"
export default async function PostPage({ params }) {
  const { id } = await params; // Extract the 'id' from the URL

  // Fetch the specific post using the dynamic ID
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await response.json();

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <Link href="/posts" style={{ color: '#0070f3', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>
        ← Back to all posts
      </Link>
      
      <h1 style={{ textTransform: 'capitalize' }}>{post.title}</h1>
      
      <div style={{ 
        marginTop: '1.5rem', 
        padding: '1.5rem', 
        backgroundColor: '#f4f4f4', 
        borderRadius: '8px',
        lineHeight: '1.6'
      }}>
        <p>{post.body}</p>
      </div>
      
      <p style={{ marginTop: '1rem', color: '#666', fontSize: '0.9rem' }}>
        Post ID: {post.id} | User ID: {post.userId}
      </p>
    </main>
  );
}
// app/posts/page.js

// Notice the "async" keyword right here!
export default async function PostsPage() {
  
  // We can use await directly. No useEffect needed!
  // We are fetching 5 fake posts from a free testing API
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  const posts = await response.json();

  return (
    <main style={{ padding: '2rem' }}>
      <h1>Latest Posts 📝</h1>
      <p>Data fetched directly on the server!</p>
      
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {posts.map((post) => (
          <li key={post.id} style={{ 
            border: '1px solid #ddd', 
            padding: '1rem', 
            marginBottom: '1rem', 
            borderRadius: '8px',
            backgroundColor: '#f9f9f9'
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0', textTransform: 'capitalize' }}>{post.title}</h3>
            <p style={{ margin: 0, color: '#555' }}>{post.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

// Before: Dynamic Routing
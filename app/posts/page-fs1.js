// // app/posts/page.js
// import Link from 'next/link'; // Import Link

// export default async function PostsPage() {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
//   const posts = await response.json();

//   return (
//     <main style={{ padding: '2rem' }}>
//       <h1>Latest Posts 📝</h1>
//       <p>Click on a title to read the full post!</p>
      
//       <ul style={{ listStyleType: 'none', padding: 0 }}>
//         {posts.map((post) => (
//           <li key={post.id} style={{ 
//             border: '1px solid #ddd', 
//             padding: '1rem', 
//             marginBottom: '1rem', 
//             borderRadius: '8px',
//             backgroundColor: '#f9f9f9'
//           }}>
//             {/* Wrap the title in a Link to the dynamic route! */}
//             <Link href={`/posts/${post.id}`} style={{ 
//               textDecoration: 'none', 
//               color: '#0070f3', 
//               fontWeight: 'bold',
//               fontSize: '1.2rem'
//             }}>
//               {post.title}
//             </Link>
//             <p style={{ margin: '0.5rem 0 0 0', color: '#555' }}>{post.body.substring(0, 100)}...</p>
//           </li>
//         ))}
//       </ul>
//     </main>
//   );
// }


// app/posts/page.js
import Link from 'next/link';

export default async function PostsPage() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
  const posts = await response.json();

  return (
    // 👇 ADDED max-w-3xl and mx-auto HERE 👇
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-2">Latest Posts 📝</h1>
      <p className="text-gray-600 mb-6">Click on a title to read the full post!</p>
      
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
            <Link href={`/posts/${post.id}`} className="text-xl font-bold text-blue-600 hover:text-blue-800">
              {post.title}
            </Link>
            <p className="mt-2 text-gray-500">{post.body.substring(0, 100)}...</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
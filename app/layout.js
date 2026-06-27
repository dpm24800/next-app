// app/layout.js
import Link from 'next/link'; // 1. Import Link

export const metadata = {
  title: 'My Simple Next.js App',
  description: 'Learning the basics',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
        
        {/* --- THIS IS YOUR NEW NAVBAR --- */}
        <nav style={{ 
          padding: '1rem', 
          backgroundColor: '#333', 
          display: 'flex', 
          gap: '1.5rem' 
        }}>
          <Link href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>🏠 Home</Link>
          <Link href="/about" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📄 About</Link>
          <Link href="/posts" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>📝 Posts</Link>
        </nav>

        {/* --- THIS IS WHERE YOUR PAGES GO --- */}
        {/* {children} is a special prop that renders the actual page (like page.js) */}
        {children}

      </body>
    </html>
  );
}